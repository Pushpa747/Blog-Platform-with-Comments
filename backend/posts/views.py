from rest_framework import generics, status, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from django.db.models import Q, F, Count
from django.contrib.auth.models import User
from .models import BlogPost, Comment
from .serializers import BlogPostSerializer, BlogPostDetailSerializer, CommentSerializer
from .permissions import IsAuthorOrAdminOrReadOnly

class BlogPostListCreateView(generics.ListCreateAPIView):
    serializer_class = BlogPostSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        queryset = BlogPost.objects.all()

        # If normal user requesting public list, show published unless admin or my-posts filter
        if not (self.request.user.is_authenticated and (self.request.user.is_staff or self.request.query_params.get('all') == 'true')):
            queryset = queryset.filter(published=True)

        # Search parameter (title, content, category)
        search_query = self.request.query_params.get('search') or self.request.query_params.get('q')
        if search_query:
            queryset = queryset.filter(
                Q(title__icontains=search_query) |
                Q(content__icontains=search_query) |
                Q(category__icontains=search_query)
            )

        # Category filter
        category = self.request.query_params.get('category')
        if category and category.lower() != 'all':
            queryset = queryset.filter(category__iexact=category)

        # Author filter
        author_id = self.request.query_params.get('author')
        if author_id:
            queryset = queryset.filter(author_id=author_id)

        # Ordering / Sorting
        sort = self.request.query_params.get('sort')
        if sort == 'popular':
            queryset = queryset.order_by('-views', '-created_at')
        elif sort == 'oldest':
            queryset = queryset.order_by('created_at')
        else:
            queryset = queryset.order_by('-created_at')

        return queryset

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)

class BlogPostDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = BlogPost.objects.all()
    serializer_class = BlogPostDetailSerializer
    permission_classes = [IsAuthorOrAdminOrReadOnly]

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        # Increment views counter atomically
        BlogPost.objects.filter(pk=instance.pk).update(views=F('views') + 1)
        instance.refresh_from_db()
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

class UserMyPostsView(generics.ListAPIView):
    serializer_class = BlogPostSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return BlogPost.objects.filter(author=self.request.user).order_by('-created_at')

class CommentListCreateView(generics.ListCreateAPIView):
    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        post_id = self.kwargs.get('post_id')
        return Comment.objects.filter(post_id=post_id).order_by('created_at')

    def perform_create(self, serializer):
        post_id = self.kwargs.get('post_id')
        post = generics.get_object_or_404(BlogPost, pk=post_id)
        serializer.save(author=self.request.user, post=post)

class CommentDeleteView(generics.DestroyAPIView):
    queryset = Comment.objects.all()
    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_destroy(self, instance):
        # Allow deletion if user is comment author, post author, or admin
        user = self.request.user
        if instance.author == user or instance.post.author == user or user.is_staff or user.is_superuser:
            instance.delete()
        else:
            self.permission_denied(self.request, message="You do not have permission to delete this comment.")

class UserDashboardStatsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        user_posts = BlogPost.objects.filter(author=user)
        total_posts = user_posts.count()
        published_posts = user_posts.filter(published=True).count()
        draft_posts = user_posts.filter(published=False).count()
        total_comments = Comment.objects.filter(post__author=user).count()

        recent_posts = BlogPostSerializer(user_posts.order_by('-created_at')[:5], many=True).data

        return Response({
            'username': user.username,
            'total_posts': total_posts,
            'published_posts': published_posts,
            'draft_posts': draft_posts,
            'total_comments': total_comments,
            'recent_posts': recent_posts,
        })

class AdminStatsView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def get(self, request):
        total_users = User.objects.count()
        total_posts = BlogPost.objects.count()
        published_posts = BlogPost.objects.filter(published=True).count()
        total_comments = Comment.objects.count()

        return Response({
            'total_users': total_users,
            'total_posts': total_posts,
            'published_posts': published_posts,
            'total_comments': total_comments,
        })

class AdminPostListView(generics.ListAPIView):
    queryset = BlogPost.objects.all().order_by('-created_at')
    serializer_class = BlogPostSerializer
    permission_classes = [permissions.IsAdminUser]

class AdminPostDeleteView(generics.DestroyAPIView):
    queryset = BlogPost.objects.all()
    serializer_class = BlogPostSerializer
    permission_classes = [permissions.IsAdminUser]

class AdminCommentListView(generics.ListAPIView):
    queryset = Comment.objects.all().order_by('-created_at')
    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAdminUser]

class AdminCommentDeleteView(generics.DestroyAPIView):
    queryset = Comment.objects.all()
    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAdminUser]
