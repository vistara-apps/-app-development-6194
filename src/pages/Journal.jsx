import React, { useState, useEffect } from 'react';
import { Mic, MicOff, FileText, Play, Pause } from 'lucide-react';

const Journal = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [audioURL, setAudioURL] = useState('');
  const [entries, setEntries] = useState([]);
  const [transcription, setTranscription] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Load existing journal entries
    const savedEntries = JSON.parse(localStorage.getItem('fastflow_journal') || '[]');
    setEntries(savedEntries);
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks = [];

      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/wav' });
        const url = URL.createObjectURL(blob);
        setAudioURL(url);
        processAudio(blob);
      };

      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Unable to access microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorder) {
      mediaRecorder.stop();
      mediaRecorder.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
    }
  };

  const processAudio = async (audioBlob) => {
    setLoading(true);
    try {
      // For demo purposes, we'll simulate transcription
      // In a real app, you would send the audio to OpenAI Whisper API
      setTimeout(() => {
        const mockTranscription = "This is a demo transcription. In a real implementation, this would be processed by OpenAI Whisper API to convert speech to text.";
        setTranscription(mockTranscription);
        setLoading(false);
      }, 2000);
    } catch (error) {
      console.error('Error transcribing audio:', error);
      setTranscription('Error: Unable to transcribe audio');
      setLoading(false);
    }
  };

  const saveEntry = () => {
    if (!transcription.trim()) return;

    const entry = {
      id: Date.now(),
      date: new Date().toISOString(),
      transcription: transcription.trim(),
      audioURL: audioURL
    };

    const updatedEntries = [entry, ...entries];
    setEntries(updatedEntries);
    localStorage.setItem('fastflow_journal', JSON.stringify(updatedEntries));

    // Reset form
    setTranscription('');
    setAudioURL('');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="page-content" style={{ padding: '20px 16px' }}>
      <h1 style={{ marginBottom: '20px', color: '#667eea' }}>Voice Journal</h1>
      
      {/* Recording Section */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
          <Mic size={24} color="#667eea" />
          <h3 style={{ marginLeft: '12px', color: '#333' }}>Record Your Thoughts</h3>
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <button
            className={isRecording ? "btn-secondary" : "btn-primary"}
            onClick={isRecording ? stopRecording : startRecording}
            style={{ 
              width: '120px', 
              height: '120px', 
              borderRadius: '50%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
              fontSize: '14px'
            }}
          >
            {isRecording ? (
              <>
                <MicOff size={32} />
                <span style={{ marginTop: '8px' }}>Stop</span>
              </>
            ) : (
              <>
                <Mic size={32} />
                <span style={{ marginTop: '8px' }}>Record</span>
              </>
            )}
          </button>
          
          {isRecording && (
            <div style={{ color: '#dc3545', fontSize: '14px', marginBottom: '16px' }}>
              🔴 Recording... Tap to stop
            </div>
          )}
          
          {audioURL && !loading && (
            <div style={{ marginBottom: '20px' }}>
              <audio controls style={{ width: '100%', marginBottom: '16px' }}>
                <source src={audioURL} type="audio/wav" />
              </audio>
            </div>
          )}
          
          {loading && (
            <div style={{ marginBottom: '20px' }}>
              <div className="spinner" style={{ margin: '0 auto 12px' }}></div>
              <div style={{ color: '#667eea', fontSize: '14px' }}>
                Transcribing your audio...
              </div>
            </div>
          )}
          
          {transcription && (
            <div style={{ marginBottom: '20px' }}>
              <div style={{ 
                background: '#f8f9fa', 
                padding: '16px', 
                borderRadius: '12px',
                textAlign: 'left',
                marginBottom: '16px'
              }}>
                <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>
                  TRANSCRIPTION:
                </div>
                <div style={{ fontSize: '14px', lineHeight: '1.5' }}>
                  {transcription}
                </div>
              </div>
              
              <button className="btn-primary" onClick={saveEntry}>
                <FileText size={16} style={{ marginRight: '8px' }} />
                Save Entry
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Previous Entries */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
          <FileText size={24} color="#667eea" />
          <h3 style={{ marginLeft: '12px', color: '#333' }}>Previous Entries</h3>
        </div>
        
        {entries.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#666', padding: '40px 20px' }}>
            <Mic size={48} color="#ccc" style={{ marginBottom: '16px' }} />
            <div style={{ fontSize: '16px', marginBottom: '8px' }}>No journal entries yet</div>
            <div style={{ fontSize: '14px' }}>
              Record your first voice note to track your fasting journey
            </div>
          </div>
        ) : (
          <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {entries.map((entry) => (
              <div 
                key={entry.id}
                style={{
                  borderBottom: '1px solid #e9ecef',
                  paddingBottom: '16px',
                  marginBottom: '16px'
                }}
              >
                <div style={{ 
                  fontSize: '12px', 
                  color: '#667eea', 
                  fontWeight: '500',
                  marginBottom: '8px' 
                }}>
                  {formatDate(entry.date)}
                </div>
                
                <div style={{ 
                  fontSize: '14px', 
                  lineHeight: '1.5', 
                  color: '#333',
                  marginBottom: '12px'
                }}>
                  {entry.transcription}
                </div>
                
                {entry.audioURL && (
                  <audio controls style={{ width: '100%', height: '32px' }}>
                    <source src={entry.audioURL} type="audio/wav" />
                  </audio>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ 
        marginTop: '20px', 
        padding: '16px', 
        background: '#f8f9fa', 
        borderRadius: '12px', 
        fontSize: '14px', 
        color: '#666',
        textAlign: 'center'
      }}>
        💡 Voice journaling helps track your fasting experience and identify patterns over time
      </div>
    </div>
  );
};

export default Journal;