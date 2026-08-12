from rest_framework import serializers
from django.contrib.auth.models import User
from .models import BlogPost, Comment

class UserSummarySerializer(serializers.ModelSerializer):
    bio = serializers.CharField(source='profile.bio', read_only=True, default='')
    avatar_url = serializers.CharField(source='profile.avatar_url', read_only=True, default='')

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'bio', 'avatar_url']

class CommentSerializer(serializers.ModelSerializer):
    author = UserSummarySerializer(read_only=True)
    author_username = serializers.ReadOnlyField(source='author.username')
    post_title = serializers.ReadOnlyField(source='post.title')

    class Meta:
        model = Comment
        fields = ['id', 'post', 'post_title', 'author', 'author_username', 'content', 'created_at', 'updated_at']
        read_only_fields = ['id', 'author', 'created_at', 'updated_at']

class BlogPostSerializer(serializers.ModelSerializer):
    author = UserSummarySerializer(read_only=True)
    author_username = serializers.ReadOnlyField(source='author.username')
    comments_count = serializers.SerializerMethodField()

    class Meta:
        model = BlogPost
        fields = [
            'id', 'title', 'content', 'author', 'author_username',
            'category', 'featured_image', 'published', 'views',
            'comments_count', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'author', 'views', 'created_at', 'updated_at']

    def get_comments_count(self, obj):
        return obj.comments.count()

class BlogPostDetailSerializer(BlogPostSerializer):
    comments = CommentSerializer(many=True, read_only=True)

    class Meta(BlogPostSerializer.Meta):
        fields = BlogPostSerializer.Meta.fields + ['comments']
