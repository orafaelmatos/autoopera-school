from rest_framework import viewsets, permissions
from .models import Lesson, LessonNotes
from .serializers import LessonSerializer, LessonNotesSerializer

class LessonViewSet(viewsets.ModelViewSet):
    queryset = Lesson.objects.all()
    serializer_class = LessonSerializer

    def get_queryset(self):
        user = self.request.user
        if user.role == 'TEACHER':
            return Lesson.objects.filter(teacher=user)
        return Lesson.objects.filter(student=user)

class LessonNotesViewSet(viewsets.ModelViewSet):
    queryset = LessonNotes.objects.all()
    serializer_class = LessonNotesSerializer
