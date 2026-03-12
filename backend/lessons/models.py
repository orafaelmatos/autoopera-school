from django.db import models
from django.conf import settings
from courses.models import Course

class Lesson(models.Model):
    STATUS_CHOICES = (
        ('SCHEDULED', 'Scheduled'),
        ('COMPLETED', 'Completed'),
        ('CANCELLED', 'Cancelled'),
    )
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='lessons')
    student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='lessons_student', blank=True, null=True)
    teacher = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='lessons_teacher')
    topic = models.CharField(max_length=255)
    datetime = models.DateTimeField()
    duration_minutes = models.IntegerField(default=60)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='SCHEDULED')
    online_link = models.URLField(blank=True, null=True)

    def __str__(self):
        return f"{self.topic} ({self.datetime.strftime('%Y-%m-%d %H:%M')})"

class LessonNotes(models.Model):
    lesson = models.OneToOneField(Lesson, on_delete=models.CASCADE, related_name='notes')
    grammar = models.TextField(blank=True, null=True)
    vocabulary = models.TextField(blank=True, null=True)
    homework = models.TextField(blank=True, null=True)
    teacher_feedback = models.TextField(blank=True, null=True)
    attachments = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"Notes for {self.lesson.topic}"
