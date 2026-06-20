import streamlit as st
import pandas as pd
import plotly.express as px
import numpy as np
import io
import os
import tempfile
from google.cloud import speech
from pydub import AudioSegment
from textblob import TextBlob
import yake
import spacy
from datetime import datetime, timedelta

# Load spaCy model for NLP tasks
nlp = spacy.load("en_core_web_sm")

# Real sentiment analysis using TextBlob
def analyze_sentiment(text):
    blob = TextBlob(text)
    # Get the polarity score (-1 to 1)
    polarity = blob.sentiment.polarity
    
    # Convert polarity to sentiment category
    if polarity > 0.1:
        return 'Positive', polarity
    elif polarity < -0.1:
        return 'Negative', polarity
    else:
        return 'Neutral', polarity

# Real keyword extraction using YAKE
def extract_keywords(text, max_keywords=5):
    try:
        # Initialize YAKE keyword extractor
        kw_extractor = yake.KeywordExtractor(
            lan="en",
            n=2,  # ngram size
            dedupLim=0.3,
            top=max_keywords,
            features=None
        )
        
        # Extract keywords
        keywords = kw_extractor.extract_keywords(text)
        # Return just the keywords, not their scores
        return [kw[0] for kw in keywords]
    except Exception as e:
        st.error(f"Error extracting keywords: {str(e)}")
        return []

# Identify speakers in text (basic implementation)
def identify_speakers(text):
    doc = nlp(text)
    
    # Initialize speaker tracking
    speakers = set()
    speaker_times = {}
    current_speaker = None
    word_count = 0
    
    # Simple speaker detection based on common patterns
    for sent in doc.sents:
        sent_text = sent.text.lower()
        if ":" in sent_text:
            potential_speaker = sent_text.split(":")[0].strip()
            if len(potential_speaker.split()) <= 3:  # Assume speaker names are short
                current_speaker = potential_speaker
                speakers.add(current_speaker)
                word_count = len(sent_text.split())
                speaker_times[current_speaker] = speaker_times.get(current_speaker, 0) + word_count
        elif current_speaker:
            word_count = len(sent_text.split())
            speaker_times[current_speaker] = speaker_times.get(current_speaker, 0) + word_count
    
    # If no speakers detected, use default
    if not speakers:
        speaker_times["Speaker 1"] = len(text.split())
    
    return speaker_times

# Convert audio to WAV format
def convert_audio(audio_file):
    try:
        with tempfile.TemporaryDirectory() as temp_dir:
            temp_file_path = os.path.join(temp_dir, "temp_audio.mp3")
            with open(temp_file_path, "wb") as f:
                f.write(audio_file.getvalue())

            audio = AudioSegment.from_file(temp_file_path)
            audio = audio.set_channels(1).set_frame_rate(16000)
        
            temp_wav_path = os.path.join(temp_dir, "temp_audio.wav")
            audio.export(temp_wav_path, format="wav")
            
            with open(temp_wav_path, "rb") as f:
                wav_content = f.read()

        return io.BytesIO(wav_content)
    except Exception as e:
        st.error(f"Error converting audio: {str(e)}")
        return None

# Transcribe audio using Google Speech-to-Text
def transcribe_audio(audio_file):
    client = speech.SpeechClient()
    
    audio_content = audio_file.read()
    audio_file.seek(0)
    
    audio_data = speech.RecognitionAudio(content=audio_content)
    config = speech.RecognitionConfig(
        encoding=speech.RecognitionConfig.AudioEncoding.LINEAR16,
        sample_rate_hertz=16000,
        language_code="en-US",
        enable_automatic_punctuation=True,
    )
    
    response = client.recognize(config=config, audio=audio_data)
    
    transcription = " ".join([result.alternatives[0].transcript for result in response.results])
    return transcription if transcription else "No speech detected."

# Analyze audio duration
def analyze_audio(audio_file):
    try:
        with tempfile.TemporaryDirectory() as temp_dir:
            temp_file_path = os.path.join(temp_dir, "temp_audio.mp3")
            with open(temp_file_path, "wb") as f:
                f.write(audio_file.getvalue())
            
            audio = AudioSegment.from_file(temp_file_path)
            duration_seconds = len(audio) / 1000  # Convert milliseconds to seconds
            return duration_seconds
    except Exception as e:
        st.error(f"Error analyzing audio: {str(e)}")
        return None

def main():
    st.set_page_config(page_title="Voice-to-Data Analyzer", layout="wide")
    
    st.title("🎤 Voice-to-Data Analyzer")
    st.markdown("""
    Upload your audio file (MP3 or WAV) to get detailed insights including:
    - 📝 Text transcription
    - 🔑 Key topics and themes
    - 😊 Sentiment analysis
    - 👥 Speaker analysis
    """)

    uploaded_file = st.file_uploader("Upload an audio file (MP3 or WAV)", type=['mp3', 'wav'])

    if uploaded_file is not None:
        col1, col2 = st.columns(2)
        
        with col1:
            st.subheader("📊 Audio Information")
            st.audio(uploaded_file)
            duration = analyze_audio(uploaded_file)
            if duration is not None:
                st.info(f"Duration: {duration:.2f} seconds")
        
        wav_audio = convert_audio(uploaded_file)
        
        if wav_audio:
            # Transcription
            with st.spinner("Transcribing audio..."):
                transcription = transcribe_audio(wav_audio)
            
            with col2:
                st.subheader("📝 Transcription")
                edited_transcription = st.text_area(
                    "Edit transcription if needed:", 
                    transcription, 
                    height=200
                )
                
                # Add Accept button
                if st.button("✅ Accept Transcription"):
                    st.success("Transcription accepted! Proceeding with analysis...")

                    # Analysis section
                    st.subheader("🔍 Analysis")
                    
                    # Keywords and Sentiment
                    col3, col4 = st.columns(2)
                    
                    with col3:
                        st.subheader("🔑 Key Topics")
                        keywords = extract_keywords(edited_transcription)
                        for keyword in keywords:
                            st.markdown(f"- {keyword}")

                    with col4:
                        st.subheader("😊 Sentiment Analysis")
                        sentiment, polarity = analyze_sentiment(edited_transcription)
                        sentiment_color = {
                            'Positive': 'green',
                            'Neutral': 'gray',
                            'Negative': 'red'
                        }[sentiment]
                        st.markdown(f"Overall sentiment: :{sentiment_color}[{sentiment}]")
                        st.progress(float(polarity + 1) / 2)  # Convert -1:1 to 0:1 range

                    # Speaker Analysis
                    st.subheader("👥 Speaker Analysis")
                    speaker_times = identify_speakers(edited_transcription)
                    
                    # Create speaker visualization
                    speaker_data = pd.DataFrame({
                        'Speaker': list(speaker_times.keys()),
                        'Word Count': list(speaker_times.values())
                    })
                    
                    fig = px.bar(
                        speaker_data, 
                        x='Speaker', 
                        y='Word Count',
                        title='Speaker Participation by Word Count',
                        color='Speaker'
                    )
                    st.plotly_chart(fig, use_container_width=True)

                    # Export options
                    st.subheader("📥 Export Options")
                    col5, col6 = st.columns(2)
                    
                    with col5:
                        if st.button("Download Transcription (TXT)"):
                            tmp = io.StringIO()
                            tmp.write(edited_transcription)
                            st.download_button(
                                "Click to Download",
                                tmp.getvalue(),
                                "transcription.txt",
                                "text/plain"
                            )
                    
                    with col6:
                        if st.button("Download Analysis Report (CSV)"):
                            report_data = {
                                'Metric': ['Duration (s)', 'Sentiment', 'Sentiment Score'] + [f'Keyword {i+1}' for i in range(len(keywords))],
                                'Value': [duration, sentiment, polarity] + keywords
                            }
                            report_df = pd.DataFrame(report_data)
                            csv = report_df.to_csv(index=False)
                            st.download_button(
                                "Click to Download",
                                csv,
                                "analysis_report.csv",
                                "text/csv"
                            )

if __name__ == "__main__":
    main()