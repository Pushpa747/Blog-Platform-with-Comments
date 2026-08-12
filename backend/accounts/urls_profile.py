from django.urls import path
from .views import ProfileView, AdminUserListView

urlpatterns = [
    path('profile/', ProfileView.as_view(), name='user_profile'),
    path('admin/users/', AdminUserListView.as_view(), name='admin_user_list'),
]
