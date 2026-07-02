import os
import logging
from backend.app.config import settings

logger = logging.getLogger(__name__)

# Check for GCP credentials
gcp_creds = settings.GOOGLE_APPLICATION_CREDENTIALS
if gcp_creds and os.path.exists(gcp_creds):
    os.environ["GOOGLE_APPLICATION_CREDENTIALS"] = gcp_creds
    try:
        from google.cloud import speech
        speech_client = speech.SpeechClient()
        logger.info("Google Cloud Speech-to-Text configured successfully.")
    except Exception as e:
        logger.error(f"Failed to initialize Speech client: {e}")
        speech_client = None
else:
    logger.warning("GOOGLE_APPLICATION_CREDENTIALS is not configured or file not found. Speech-to-Text will run in simulation mode.")
    speech_client = None

async def transcribe_audio(audio_bytes: bytes, sample_rate: int = 16000) -> str:
    """Transcribes citizen voice records to text using Google Speech-to-Text API, falling back to a mock template on credentials failure."""
    if not audio_bytes:
        return ""

    if not speech_client:
        logger.info("Simulating speech-to-text transcription.")
        # Simulating the default Coimbatore citizen recording
        return (
            "The main road connecting our village to the highway has been severely damaged for over 6 months. "
            "Heavy trucks have created deep potholes making it dangerous for two-wheelers and school buses."
        )

    try:
        from google.cloud import speech
        audio = speech.RecognitionAudio(content=audio_bytes)
        config = speech.RecognitionConfig(
            encoding=speech.RecognitionConfig.AudioEncoding.LINEAR16,
            sample_rate_hertz=sample_rate,
            language_code="en-IN", # Supports Indian-accented English
            alternative_language_codes=["ta-IN", "hi-IN", "te-IN"], # Tamil, Hindi, Telugu fallback
        )
        
        response = speech_client.recognize(config=config, audio=audio)
        
        transcript_parts = []
        for result in response.results:
            transcript_parts.append(result.alternatives[0].transcript)
            
        return " ".join(transcript_parts)
    except Exception as e:
        logger.error(f"Error transcribing audio: {e}")
        # Fallback to simulated text
        return (
            "The main road connecting our village to the highway has been severely damaged for over 6 months. "
            "Heavy trucks have created deep potholes making it dangerous for two-wheelers and school buses."
        )
