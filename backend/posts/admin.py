from django.contrib import admin
from .models import BlogPost, Comment

@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = ['title', 'author', 'category', 'published', 'views', 'created_at']
    list_filter = ['category', 'published', 'created_at']
    search_fields = ['title', 'content', 'author__username']
    list_editable = ['published']

@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):
    list_display = ['id', 'author', 'post', 'short_content', 'created_at']
    list_filter = ['created_at']
    search_fields = ['content', 'author__username', 'post__title']

    def short_content(self, obj):
        return obj.content[:50] + ('...' if len(obj.content) > 50 else '')
    short_content.short_description = 'Content'
