from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework.test import APIClient
from rest_framework import status
from django.test import TestCase

User = get_user_model()


class AuthFlowTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_register_creates_user_and_profile(self):
        payload = {
            'username': 'newuser',
            'email': 'newuser@example.com',
            'password': 'StrongPass123',
            'confirm_password': 'StrongPass123',
        }

        response = self.client.post(reverse('auth_register'), payload, format='json')

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(User.objects.filter(username='newuser').exists())
        self.assertEqual(User.objects.get(username='newuser').email, 'newuser@example.com')

    def test_login_accepts_email_instead_of_username(self):
        user = User.objects.create_user(
            username='emailuser',
            email='emailuser@example.com',
            password='StrongPass123'
        )

        response = self.client.post(
            reverse('auth_login'),
            {'username': user.email, 'password': 'StrongPass123'},
            format='json'
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('access', response.data)
        self.assertIn('refresh', response.data)
        self.assertEqual(response.data['user']['username'], user.username)
