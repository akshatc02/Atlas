import React, { useState } from 'react';
import { Box, CssBaseline, ThemeProvider, createTheme, styled } from '@mui/material';
import { motion } from 'framer-motion';
import UploadSection from './components/UploadSection';
import StatusSection from './components/StatusSection';
import HistorySection from './components/HistorySection';
import Sidebar from './components/Sidebar';

const futuristicTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#00ffaa',
    },
    secondary: {
      main: '#0088ff',
    },
    background: {
      default: '#0a1929',
      paper: '#112240',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", sans-serif',
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          textTransform: 'none',
          fontWeight: 600,
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 4px 15px rgba(0, 255, 170, 0.3)',
          },
        },
      },
    },
  },
});

const MainContent = styled(Box)(({ theme }) => ({
  marginLeft: '280px',
  padding: '2rem',
  minHeight: '100vh',
  [theme.breakpoints.down('md')]: {
    marginLeft: '0',
    padding: '1rem',
  },
}));

const App = () => {
  const [activeTab, setActiveTab] = useState('upload');
  const [vendorName, setVendorName] = useState('');
  const [documents, setDocuments] = useState([]);
  const [questionnaire, setQuestionnaire] = useState(null);
  const [processingQueue, setProcessingQueue] = useState([]);
  const [history, setHistory] = useState([]);

  const handleProcessDocuments = () => {
    // Simulate processing
    const newItem = {
      id: Date.now(),
      status: 'IN_PROGRESS',
      vendorName,
      documentType: documents.map(doc => doc.type).join(', '),
      fileName: documents.map(doc => doc.name).join(', '),
      uploadTime: new Date().toISOString(),
      progress: '0%',
    };

    setProcessingQueue([...processingQueue, newItem]);

    // Simulate completion after random time
    setTimeout(() => {
      setProcessingQueue(prev => 
        prev.map(item => 
          item.id === newItem.id 
            ? { ...item, status: 'COMPLETED', progress: '100%' } 
            : item
        )
      );
      
      setHistory(prev => [
        {
          id: newItem.id,
          status: 'COMPLETED',
          vendorName,
          documentType: documents.map(doc => doc.type).join(', '),
          fileName: documents.map(doc => doc.name).join(', '),
          fileSize: documents.reduce((sum, doc) => sum + doc.size, 0) / 1000 + ' KB',
          uploadTime: newItem.uploadTime,
          completionTime: new Date().toISOString(),
          processingDuration: `${Math.floor(Math.random() * 5) + 1}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
          processedBy: 'System',
          errorDetails: '-',
        },
        ...prev,
      ]);
    }, 3000 + Math.random() * 5000);
  };

  return (
    <ThemeProvider theme={futuristicTheme}>
      <CssBaseline />
      <Box sx={{ display: 'flex' }}>
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <MainContent>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'upload' && (
              <UploadSection
                vendorName={vendorName}
                setVendorName={setVendorName}
                documents={documents}
                setDocuments={setDocuments}
                questionnaire={questionnaire}
                setQuestionnaire={setQuestionnaire}
                onProcess={handleProcessDocuments}
              />
            )}
            {activeTab === 'status' && (
              <StatusSection processingQueue={processingQueue} />
            )}
            {activeTab === 'history' && <HistorySection history={history} />}
          </motion.div>
        </MainContent>
      </Box>
    </ThemeProvider>
  );
};

export default App;