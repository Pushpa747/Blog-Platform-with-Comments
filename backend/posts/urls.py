from django.urls import path
from .views import (
    BlogPostListCreateView,
    BlogPostDetailView,
    UserMyPostsView,
    CommentListCreateView,
    CommentDeleteView,
    UserDashboardStatsView,
    AdminStatsView,
    AdminPostListView,
    AdminPostDeleteView,
    AdminCommentListView,
    AdminCommentDeleteView
)

urlpatterns = [
    # Posts endpoints
    path('posts/', BlogPostListCreateView.as_view(), name='post_list_create'),
    path('posts/<int:pk>/', BlogPostDetailView.as_view(), name='post_detail'),
    path('my-posts/', UserMyPostsView.as_view(), name='user_my_posts'),
    path('user-dashboard/', UserDashboardStatsView.as_view(), name='user_dashboard_stats'),

    # Comments endpoints
    path('posts/<int:post_id>/comments/', CommentListCreateView.as_view(), name='comment_list_create'),
    path('comments/<int:pk>/', CommentDeleteView.as_view(), name='comment_delete'),

    # Admin management endpoints
    path('admin/stats/', AdminStatsView.as_view(), name='admin_stats'),
    path('admin/posts/', AdminPostListView.as_view(), name='admin_post_list'),
    path('admin/posts/<int:pk>/', AdminPostDeleteView.as_view(), name='admin_post_delete'),
    path('admin/comments/', AdminCommentListView.as_view(), name='admin_comment_list'),
    path('admin/comments/<int:pk>/', AdminCommentDeleteView.as_view(), name='admin_comment_delete'),
]
