from rest_framework import viewsets, permissions
from .models import Badge, StudentAchievement
from .serializers import BadgeSerializer, StudentAchievementSerializer

class BadgeViewSet(viewsets.ModelViewSet):
    queryset = Badge.objects.all()
    serializer_class = BadgeSerializer

class StudentAchievementViewSet(viewsets.ModelViewSet):
    queryset = StudentAchievement.objects.all()
    serializer_class = StudentAchievementSerializer

    def get_queryset(self):
        user = self.request.user
        if user.role == 'TEACHER':
            return StudentAchievement.objects.all()
        return StudentAchievement.objects.filter(student=user)
