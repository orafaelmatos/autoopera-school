from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    ROLE_CHOICES = (
        ('TEACHER', 'Teacher'),
        ('STUDENT', 'Student'),
    )
    SUBJECT_CHOICES = (
        ('ENGLISH', 'English'),
        ('MUSIC', 'Music'),
        ('GENERAL', 'General'),
    )
    role = models.CharField(max_length=10, choices=ROLE_CHOICES, default='STUDENT')
    subject = models.CharField(max_length=20, choices=SUBJECT_CHOICES, default='GENERAL')
    phone = models.CharField(max_length=20, blank=True, null=True)

    def __str__(self):
        return f"{self.email} ({self.role})"

class TeacherProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='teacher_profile')
    bio = models.TextField(blank=True, null=True)
    expertise = models.CharField(max_length=255, blank=True, null=True)
    hourly_rate = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)

    def __str__(self):
        return f"Teacher: {self.user.get_full_name() or self.user.username}"

class StudentProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='student_profile')
    level = models.CharField(max_length=50, blank=True, null=True)
    main_objective = models.TextField(blank=True, null=True)
    progress_percentage = models.IntegerField(default=0)

    def __str__(self):
        return f"Student: {self.user.get_full_name() or self.user.username}"
