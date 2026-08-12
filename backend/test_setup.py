import os
import sys

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'blog_project.settings')

import django
django.setup()

from django.core.management import call_command

print("Running makemigrations accounts posts...")
call_command('makemigrations', 'accounts', 'posts')

print("Running migrate...")
call_command('migrate')

print("Running seed_db...")
call_command('seed_db')

print("Database setup complete!")
