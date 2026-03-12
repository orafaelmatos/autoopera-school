from rest_framework import serializers
from .models import Lesson, LessonNotes
from courses.serializers import CourseSerializer
from users.serializers import UserSerializer

class LessonNotesSerializer(serializers.ModelSerializer):
    class Meta:
        model = LessonNotes
        fields = '__all__'

class LessonSerializer(serializers.ModelSerializer):
    course = CourseSerializer(read_only=True)
    student = UserSerializer(read_only=True)
    teacher = UserSerializer(read_only=True)
    notes = LessonNotesSerializer(read_only=True)

    class Meta:
        model = Lesson
        fields = '__all__'
