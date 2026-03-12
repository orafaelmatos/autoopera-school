from django.db import models
from django.conf import settings

class Document(models.Model):
    CATEGORY_CHOICES = (
        ('CONTRACT', 'Contract'),
        ('MATERIAL', 'Study Material'),
        ('HOMEWORK', 'Homework File'),
        ('ATTACHMENT', 'Lesson Attachment'),
    )
    title = models.CharField(max_length=255)
    file_url = models.URLField()
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    uploaded_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='uploaded_documents')
    student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='shared_documents', blank=True, null=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} ({self.category})"
