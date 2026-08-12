from django.db import models
from django.contrib.auth.models import User

class BlogPost(models.Model):
    CATEGORY_CHOICES = [
        ('Tech', 'Technology'),
        ('Coding', 'Coding & Software'),
        ('Design', 'UI/UX Design'),
        ('Lifestyle', 'Lifestyle'),
        ('Business', 'Business & Growth'),
        ('General', 'General'),
    ]

    title = models.CharField(max_length=255)
    content = models.TextField()
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='blog_posts')
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default='General')
    featured_image = models.CharField(max_length=500, blank=True, default='')
    published = models.BooleanField(default=True)
    views = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title

class Comment(models.Model):
    post = models.ForeignKey(BlogPost, on_delete=models.CASCADE, related_name='comments')
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='user_comments')
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['created_at']

    def __str__(self):
        return f"Comment by {self.author.username} on '{self.post.title}'"
