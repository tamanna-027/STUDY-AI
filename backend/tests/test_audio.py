from app.services.audio_service import extract_audio


video_path = "/Users/tamanna./Desktop/study-ai/backend/audio/DBMS.mp4"
output_path = "audio/DBMS.mp3"

audio_file = extract_audio(
    video_path,
    output_path
)

print("Audio extracted successfully:")
print(audio_file)