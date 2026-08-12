from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from accounts.models import UserProfile
from posts.models import BlogPost, Comment

class Command(BaseCommand):
    help = 'Seeds the database with initial users, blog posts, and comments.'

    def handle(self, *args, **kwargs):
        self.stdout.write('Seeding database...')

        # Create Admin User
        admin_user, created = User.objects.get_or_create(
            username='admin',
            defaults={
                'email': 'admin@blogsphere.com',
                'is_staff': True,
                'is_superuser': True,
            }
        )
        if created:
            admin_user.set_password('Admin@123')
            admin_user.save()
            UserProfile.objects.get_or_create(user=admin_user, defaults={'bio': 'Platform Administrator & Tech Enthusiast'})
            self.stdout.write(self.style.SUCCESS('Admin user created (admin / Admin@123)'))

        # Create Normal User 1
        user1, created = User.objects.get_or_create(
            username='user1',
            defaults={'email': 'user1@blogsphere.com'}
        )
        if created:
            user1.set_password('User@123')
            user1.save()
            UserProfile.objects.get_or_create(user=user1, defaults={'bio': 'Full-stack developer crafting scalable apps.'})
            self.stdout.write(self.style.SUCCESS('User1 created (user1 / User@123)'))

        # Create Normal User 2
        user2, created = User.objects.get_or_create(
            username='user2',
            defaults={'email': 'user2@blogsphere.com'}
        )
        if created:
            user2.set_password('User@123')
            user2.save()
            UserProfile.objects.get_or_create(user=user2, defaults={'bio': 'UX Designer passionate about minimal interfaces.'})
            self.stdout.write(self.style.SUCCESS('User2 created (user2 / User@123)'))

        # Seed Posts
        posts_data = [
            {
                'title': 'Building Modern Web Apps with React & Django REST Framework',
                'content': '''Full-stack development has evolved rapidly over recent years. Pairing React on the frontend with Django REST Framework on the backend offers an unbeatable combination of rapid iteration, clean REST API boundaries, and robust ORM integration.

In this post, we explore best practices for setting up JWT authentication, structuring decoupled frontend-backend architectures, and optimizing database queries for real-time web applications. Whether you are building personal projects or enterprise systems, this stack provides total flexibility.''',
                'author': admin_user,
                'category': 'Coding',
                'featured_image': 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
                'published': True,
                'views': 142
            },
            {
                'title': 'The Future of AI-Powered Developer Tools in 2026',
                'content': '''Artificial intelligence is reshaping software engineering at every layer of the stack. Modern AI agents can understand context, run builds, execute tests, and refactor code safely within sandboxed environments.

Developers no longer need to spend hours configuring boilerplate or debugging configuration errors manually. Instead, the focus is shifting toward architectural design, prompt orchestration, and domain-specific logic. Here are our top predictions for where developer workflows are heading next.''',
                'author': user1,
                'category': 'Tech',
                'featured_image': 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
                'published': True,
                'views': 98
            },
            {
                'title': 'Designing Clean Micro-Animations for Modern Web Interfaces',
                'content': '''Micro-animations are subtle design details that elevate good user experiences into extraordinary ones. From smooth hover transitions to interactive card transformations and loading ripples, subtle feedback makes applications feel responsive and alive.

In this guide, we break down CSS keyframes, transition timing functions, and GPU-accelerated transforms to create state-of-the-art UI components that wow users without degrading performance.''',
                'author': user2,
                'category': 'Design',
                'featured_image': 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80',
                'published': True,
                'views': 210
            },
            {
                'title': '10 Productivity Hacks for Remote Software Engineers',
                'content': '''Working remotely offers unprecedented freedom, but maintaining focus and preventing burnout requires disciplined habits. Over the past year, our team tested dozens of productivity methods.

Key takeaways include enforcing strict async communication channels, time-blocking deep work sessions, keeping clean local workspace directories, and leveraging CLI automation tools to streamline repetitive deployment tasks.''',
                'author': user1,
                'category': 'Lifestyle',
                'featured_image': 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80',
                'published': True,
                'views': 76
            },
            {
                'title': 'Mastering SQLite & Django ORM for High Performance',
                'content': '''SQLite is often underrated as a database engine for local testing and lightweight applications. When properly configured with Django ORM, SQLite supports WAL (Write-Ahead Logging), multi-threading, and lightning-fast query speeds with zero server infrastructure overhead.

Discover how to write clean Django querysets, avoid N+1 query traps using select_related and prefetch_related, and manage auto-migrations smoothly during development iterations.''',
                'author': admin_user,
                'category': 'Business',
                'featured_image': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
                'published': True,
                'views': 315
            },
            {
                'title': 'Upcoming Tech Trends in Web Architecture [Draft]',
                'content': '''This is a draft post discussing edge computing, serverless functions, and local-first database sync patterns for next-generation web applications.''',
                'author': user1,
                'category': 'Tech',
                'featured_image': '',
                'published': False,
                'views': 0
            }
        ]

        created_posts = []
        for post_data in posts_data:
            post, created = BlogPost.objects.get_or_create(
                title=post_data['title'],
                defaults=post_data
            )
            created_posts.append(post)
            if created:
                self.stdout.write(f"Created post: {post.title}")

        # Seed Comments
        comments_data = [
            (created_posts[0], user1, 'Fantastic overview! Django REST Framework with Simple JWT works seamlessly.'),
            (created_posts[0], user2, 'Loved the section on clean REST API boundaries. Really helpful for my project.'),
            (created_posts[1], admin_user, 'AI developer tools are definitely accelerating full-stack workflows!'),
            (created_posts[2], user1, 'The CSS micro-animations in this platform look incredibly smooth!'),
            (created_posts[4], user2, 'SQLite with Django ORM is so convenient for quick prototyping and local viva demos.')
        ]

        for post, author, content in comments_data:
            comment, created = Comment.objects.get_or_create(
                post=post,
                author=author,
                content=content
            )
            if created:
                self.stdout.write(f"Added comment by {author.username} on {post.title}")

        self.stdout.write(self.style.SUCCESS('Database successfully seeded with demo data!'))
