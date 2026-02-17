# Future Yards Configuration
# Файл конфигурации для разных окружений

import os
from datetime import timedelta

class Config:
    """Базовая конфигурация"""
    
    # Database
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL', 'sqlite:///database.db')
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    
    # Sessions
    PERMANENT_SESSION_LIFETIME = timedelta(days=7)
    
    # Security
    SECRET_KEY = os.environ.get('SECRET_KEY', 'future_yards_hackathon_secret_key_change_in_production')
    
    # Debug
    DEBUG = os.environ.get('DEBUG', True)
    
    # App settings
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB max upload
    JSON_SORT_KEYS = False
    
    # Recycling settings
    POINTS_PER_KG = {
        'plastic': 10,
        'glass': 8,
        'paper': 5,
        'metal': 12,
        'cardboard': 6,
        'aluminum': 15
    }
    
    # Marketplace settings
    MAX_BOOKING_PER_WEEK = 3
    BOOKING_DURATION_HOURS = 2
    
    # Logging
    LOG_LEVEL = os.environ.get('LOG_LEVEL', 'INFO')
    LOG_FILE = 'future_yards.log'

class DevelopmentConfig(Config):
    """Конфигурация для разработки"""
    DEBUG = True
    TESTING = False

class ProductionConfig(Config):
    """Конфигурация для продакшена"""
    DEBUG = False
    TESTING = False
    SECRET_KEY = os.environ.get('SECRET_KEY', 'change-this-in-production-to-random-string')
    
    # Use environment variable for database
    SQLALCHEMY_DATABASE_URI = os.environ.get(
        'DATABASE_URL', 
        'postgresql://user:password@localhost/future_yards'
    )

class TestingConfig(Config):
    """Конфигурация для тестирования"""
    DEBUG = True
    TESTING = True
    SQLALCHEMY_DATABASE_URI = 'sqlite:///:memory:'
    SECRET_KEY = 'test-secret-key'

# Select configuration based on environment
config_name = os.environ.get('FLASK_ENV', 'development')
config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'testing': TestingConfig
}[config_name]
