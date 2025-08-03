import React, { useState } from 'react';
import { 
  Box, 
  TextField, 
  Button, 
  Typography, 
  styled, 
  Paper,
  Chip,
  IconButton,
  LinearProgress,
  Alert,
  Divider
} from '@mui/material';
import { useDropzone } from 'react-dropzone';
import { 
  Upload as UploadIcon, 
  Description, 
  Quiz, 
  Delete, 
  CheckCircle,
  Error,
  CloudUpload
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

const FuturisticCard = styled(Paper)(({ theme, isActive }) => ({
  background: isActive 
    ? 'linear-gradient(135deg, rgba(0, 255, 170, 0.1) 0%, rgba(0, 136, 255, 0.05) 100%)'
    : 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%)',
  border: `2px solid ${isActive ? theme.palette.primary.main : 'rgba(255, 255, 255, 0.1)'}`,
  borderRadius: '16px',
  padding: '2rem',
  backdropFilter: 'blur(10px)',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: isActive 
      ? 'linear-gradient(45deg, transparent 30%, rgba(0, 255, 170, 0.1) 50%, transparent 70%)'
      : 'none',
    animation: isActive ? 'shimmer 2s infinite' : 'none',
  },
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: isActive 
      ? '0 8px 32px rgba(0, 255, 170, 0.3)'
      : '0 8px 32px rgba(0, 0, 0, 0.3)',
    borderColor: theme.palette.primary.main,
  },
  '@keyframes shimmer': {
    '0%': { transform: 'translateX(-100%)' },
    '100%': { transform: 'translateX(100%)' },
  },
}));

const DropzoneContainer = styled(Box)(({ theme, isActive, variant }) => ({
  border: `2px dashed ${isActive ? theme.palette.primary.main : theme.palette.divider}`,
  borderRadius: '12px',
  padding: '2rem',
  textAlign: 'center',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  backgroundColor: isActive 
    ? 'rgba(0, 255, 170, 0.05)' 
    : variant === 'questionnaire' 
      ? 'rgba(0, 136, 255, 0.05)' 
      : 'rgba(255, 255, 255, 0.02)',
  marginBottom: '1rem',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    borderColor: theme.palette.primary.main,
    backgroundColor: isActive 
      ? 'rgba(0, 255, 170, 0.1)' 
      : variant === 'questionnaire' 
        ? 'rgba(0, 136, 255, 0.1)' 
        : 'rgba(255, 255, 255, 0.05)',
    transform: 'scale(1.02)',
  },
}));

const FilePreview = styled(Box)(({ theme, status }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: '1rem',
  margin: '0.5rem 0',
  borderRadius: '12px',
  backgroundColor: status === 'uploading' 
    ? 'rgba(0, 255, 170, 0.1)' 
    : status === 'error' 
      ? 'rgba(255, 0, 0, 0.1)' 
      : 'rgba(255, 255, 255, 0.05)',
  border: `1px solid ${status === 'uploading' 
    ? theme.palette.primary.main 
    : status === 'error' 
      ? theme.palette.error.main 
      : 'rgba(255, 255, 255, 0.1)'}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateX(4px)',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
  },
}));

const UploadSection = ({ 
  vendorName, 
  setVendorName, 
  documents, 
  setDocuments, 
  questionnaire,
  setQuestionnaire,
  onProcess 
}) => {
  const [uploadStatus, setUploadStatus] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);

  const vendorDropzone = useDropzone({
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/msword': ['.doc'],
      'text/plain': ['.txt'],
    },
    onDrop: (acceptedFiles) => {
      const newDocuments = acceptedFiles.map(file => ({
        file,
        name: file.name,
        type: file.type.includes('pdf') ? 'PDF' : 
              file.type.includes('word') ? 'Word' : 
              file.type.includes('text') ? 'Text' : 'Document',
        size: file.size,
        id: Date.now() + Math.random(),
      }));
      setDocuments([...documents, ...newDocuments]);
      
      // Simulate upload progress
      newDocuments.forEach(doc => {
        setUploadStatus(prev => ({ ...prev, [doc.id]: 'uploading' }));
        setTimeout(() => {
          setUploadStatus(prev => ({ ...prev, [doc.id]: 'completed' }));
        }, 1000 + Math.random() * 2000);
      });
    },
  });

  const questionnaireDropzone = useDropzone({
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/msword': ['.doc'],
    },
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        setQuestionnaire({
          file,
          name: file.name,
          type: file.type.includes('pdf') ? 'PDF' : 'Word',
          size: file.size,
          id: Date.now(),
        });
      }
    },
  });

  const removeDocument = (index) => {
    const newDocuments = [...documents];
    const removedDoc = newDocuments.splice(index, 1)[0];
    setDocuments(newDocuments);
    setUploadStatus(prev => {
      const newStatus = { ...prev };
      delete newStatus[removedDoc.id];
      return newStatus;
    });
  };

  const removeQuestionnaire = () => {
    setQuestionnaire(null);
  };

  const handleProcess = async () => {
    setIsProcessing(true);
    // Simulate processing delay
    setTimeout(() => {
      onProcess();
      setIsProcessing(false);
    }, 2000);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Box>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Typography 
          variant="h3" 
          gutterBottom 
          sx={{ 
            color: 'white', 
            marginBottom: '1rem',
            background: 'linear-gradient(45deg, #00ffaa, #0088ff)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 700,
          }}
        >
          AI Document Processor
        </Typography>
        <Typography 
          variant="h6" 
          sx={{ 
            color: 'rgba(255, 255, 255, 0.7)', 
            marginBottom: '3rem',
            fontWeight: 300,
          }}
        >
          Upload vendor documents and questionnaire for AI-powered analysis
        </Typography>
      </motion.div>

      <Box sx={{ display: 'grid', gap: '2rem', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' } }}>
        {/* Vendor Information */}
        <FuturisticCard>
          <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
            <Description sx={{ color: '#00ffaa', marginRight: '0.5rem' }} />
            <Typography variant="h5" sx={{ color: 'white', fontWeight: 600 }}>
              Vendor Information
            </Typography>
          </Box>
          
          <TextField
            fullWidth
            label="Vendor Name"
            value={vendorName}
            onChange={(e) => setVendorName(e.target.value)}
            sx={{ marginBottom: '1.5rem' }}
            InputProps={{
              sx: {
                borderRadius: '12px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                '&:focus-within': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                },
              },
            }}
            InputLabelProps={{
              sx: { color: 'rgba(255, 255, 255, 0.7)' }
            }}
          />

          <Typography variant="h6" gutterBottom sx={{ color: 'white', marginBottom: '1rem' }}>
            Vendor Documents
          </Typography>
          
          <DropzoneContainer {...vendorDropzone.getRootProps()} isActive={vendorDropzone.isDragActive}>
            <input {...vendorDropzone.getInputProps()} />
            <CloudUpload sx={{ 
              fontSize: '3rem', 
              color: vendorDropzone.isDragActive ? '#00ffaa' : 'rgba(255, 255, 255, 0.5)',
              marginBottom: '1rem'
            }} />
            <Typography variant="body1" sx={{ color: 'white', marginBottom: '0.5rem' }}>
              {vendorDropzone.isDragActive ? 'Drop vendor documents here' : 'Drag & drop vendor documents'}
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
              Supports PDF, Word, and Text files
            </Typography>
          </DropzoneContainer>

          <AnimatePresence>
            {documents.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Typography variant="h6" gutterBottom sx={{ color: 'white', marginTop: '1.5rem' }}>
                  Uploaded Documents ({documents.length})
                </Typography>
                {documents.map((doc, index) => (
                  <motion.div
                    key={doc.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <FilePreview status={uploadStatus[doc.id] || 'completed'}>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography sx={{ color: 'white', fontWeight: 500 }}>
                          {doc.name}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                          {doc.type} • {formatFileSize(doc.size)}
                        </Typography>
                        {uploadStatus[doc.id] === 'uploading' && (
                          <LinearProgress 
                            sx={{ 
                              marginTop: '0.5rem',
                              height: '4px',
                              borderRadius: '2px',
                              backgroundColor: 'rgba(255, 255, 255, 0.1)',
                              '& .MuiLinearProgress-bar': {
                                backgroundColor: '#00ffaa',
                              },
                            }} 
                          />
                        )}
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {uploadStatus[doc.id] === 'completed' && (
                          <CheckCircle sx={{ color: '#00ffaa', fontSize: '1.2rem' }} />
                        )}
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => removeDocument(index)}
                          sx={{ 
                            backgroundColor: 'rgba(255, 0, 0, 0.1)',
                            '&:hover': { backgroundColor: 'rgba(255, 0, 0, 0.2)' }
                          }}
                        >
                          <Delete fontSize="small" />
                        </IconButton>
                      </Box>
                    </FilePreview>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </FuturisticCard>

        {/* Questionnaire Upload */}
        <FuturisticCard variant="questionnaire">
          <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
            <Quiz sx={{ color: '#0088ff', marginRight: '0.5rem' }} />
            <Typography variant="h5" sx={{ color: 'white', fontWeight: 600 }}>
              Questionnaire
            </Typography>
          </Box>
          
          <Typography variant="body1" sx={{ color: 'rgba(255, 255, 255, 0.7)', marginBottom: '1.5rem' }}>
            Upload the questionnaire document that will be filled with answers from the vendor documents.
          </Typography>

          <DropzoneContainer 
            {...questionnaireDropzone.getRootProps()} 
            isActive={questionnaireDropzone.isDragActive}
            variant="questionnaire"
          >
            <input {...questionnaireDropzone.getInputProps()} />
            <Quiz sx={{ 
              fontSize: '3rem', 
              color: questionnaireDropzone.isDragActive ? '#0088ff' : 'rgba(0, 136, 255, 0.5)',
              marginBottom: '1rem'
            }} />
            <Typography variant="body1" sx={{ color: 'white', marginBottom: '0.5rem' }}>
              {questionnaireDropzone.isDragActive ? 'Drop questionnaire here' : 'Drag & drop questionnaire'}
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
              Supports PDF and Word files
            </Typography>
          </DropzoneContainer>

          <AnimatePresence>
            {questionnaire && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Typography variant="h6" gutterBottom sx={{ color: 'white', marginTop: '1.5rem' }}>
                  Selected Questionnaire
                </Typography>
                <FilePreview status="completed">
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography sx={{ color: 'white', fontWeight: 500 }}>
                      {questionnaire.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                      {questionnaire.type} • {formatFileSize(questionnaire.size)}
                    </Typography>
                  </Box>
                  <IconButton
                    size="small"
                    color="error"
                    onClick={removeQuestionnaire}
                    sx={{ 
                      backgroundColor: 'rgba(255, 0, 0, 0.1)',
                      '&:hover': { backgroundColor: 'rgba(255, 0, 0, 0.2)' }
                    }}
                  >
                    <Delete fontSize="small" />
                  </IconButton>
                </FilePreview>
              </motion.div>
            )}
          </AnimatePresence>
        </FuturisticCard>
      </Box>

      {/* Process Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          marginTop: '3rem',
          gap: '1rem',
          flexWrap: 'wrap'
        }}>
          <Button
            variant="contained"
            size="large"
            disabled={!vendorName || documents.length === 0 || !questionnaire || isProcessing}
            onClick={handleProcess}
            sx={{
              padding: '1rem 3rem',
              fontSize: '1.1rem',
              borderRadius: '16px',
              background: 'linear-gradient(45deg, #00ffaa, #0088ff)',
              boxShadow: '0 8px 32px rgba(0, 255, 170, 0.3)',
              '&:hover': {
                background: 'linear-gradient(45deg, #00cc88, #0066cc)',
                transform: 'translateY(-2px)',
                boxShadow: '0 12px 40px rgba(0, 255, 170, 0.4)',
              },
              '&:disabled': {
                background: 'rgba(255, 255, 255, 0.1)',
                color: 'rgba(255, 255, 255, 0.3)',
                transform: 'none',
                boxShadow: 'none',
              },
            }}
          >
            {isProcessing ? 'Processing...' : 'Process Documents with AI'}
          </Button>
        </Box>

        {/* Validation Messages */}
        <Box sx={{ marginTop: '1rem', textAlign: 'center' }}>
          <AnimatePresence>
            {!vendorName && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <Alert severity="info" sx={{ 
                  backgroundColor: 'rgba(0, 136, 255, 0.1)',
                  border: '1px solid rgba(0, 136, 255, 0.3)',
                  color: '#0088ff'
                }}>
                  Please enter a vendor name
                </Alert>
              </motion.div>
            )}
            {documents.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <Alert severity="info" sx={{ 
                  backgroundColor: 'rgba(0, 136, 255, 0.1)',
                  border: '1px solid rgba(0, 136, 255, 0.3)',
                  color: '#0088ff'
                }}>
                  Please upload vendor documents
                </Alert>
              </motion.div>
            )}
            {!questionnaire && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <Alert severity="info" sx={{ 
                  backgroundColor: 'rgba(0, 136, 255, 0.1)',
                  border: '1px solid rgba(0, 136, 255, 0.3)',
                  color: '#0088ff'
                }}>
                  Please upload a questionnaire document
                </Alert>
              </motion.div>
            )}
          </AnimatePresence>
        </Box>
      </motion.div>
    </Box>
  );
};

export default UploadSection;