import React from 'react';
import { 
  Box, 
  Typography, 
  TextField, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper, 
  Chip, 
  IconButton,
  styled
} from '@mui/material';
import { 
  Search, 
  Visibility, 
  ContentCopy, 
  Download,
  History,
  CheckCircle,
  Error,
  Warning
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

const FuturisticTableContainer = styled(TableContainer)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%)',
  borderRadius: '16px',
  overflow: 'hidden',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  backdropFilter: 'blur(10px)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
}));

const StatusChip = styled(Chip)(({ theme, status }) => ({
  borderRadius: '20px',
  fontWeight: 600,
  textTransform: 'uppercase',
  fontSize: '0.75rem',
  padding: '4px 12px',
  backgroundColor: status === 'COMPLETED' 
    ? 'rgba(0, 255, 170, 0.2)' 
    : status === 'ERROR' 
      ? 'rgba(255, 0, 0, 0.2)' 
      : 'rgba(255, 193, 7, 0.2)',
  color: status === 'COMPLETED' 
    ? '#00ffaa' 
    : status === 'ERROR' 
      ? '#ff4444' 
      : '#ffc107',
  border: `1px solid ${status === 'COMPLETED' 
    ? 'rgba(0, 255, 170, 0.3)' 
    : status === 'ERROR' 
      ? 'rgba(255, 0, 0, 0.3)' 
      : 'rgba(255, 193, 7, 0.3)'}`,
  '& .MuiChip-label': {
    padding: '0 8px',
  },
}));

const SearchField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: '12px',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.08)',
      borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    '&.Mui-focused': {
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      borderColor: '#00ffaa',
      boxShadow: '0 0 0 2px rgba(0, 255, 170, 0.2)',
    },
    '& input': {
      color: 'white',
      '&::placeholder': {
        color: 'rgba(255, 255, 255, 0.5)',
        opacity: 1,
      },
    },
  },
  '& .MuiInputLabel-root': {
    color: 'rgba(255, 255, 255, 0.7)',
  },
}));

const statusColors = {
  COMPLETED: 'success',
  ERROR: 'error',
  CANCELLED: 'warning',
};

const getStatusIcon = (status) => {
  switch (status) {
    case 'COMPLETED':
      return <CheckCircle sx={{ fontSize: '1rem', color: '#00ffaa' }} />;
    case 'ERROR':
      return <Error sx={{ fontSize: '1rem', color: '#ff4444' }} />;
    case 'CANCELLED':
      return <Warning sx={{ fontSize: '1rem', color: '#ffc107' }} />;
    default:
      return null;
  }
};

const HistorySection = ({ history }) => {
  const [searchTerm, setSearchTerm] = React.useState('');

  const filteredHistory = history.filter(item =>
    item.vendorName.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
          Processing History
        </Typography>
        <Typography 
          variant="h6" 
          sx={{ 
            color: 'rgba(255, 255, 255, 0.7)', 
            marginBottom: '2rem',
            fontWeight: 300,
          }}
        >
          View all your processed documents and their results
        </Typography>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <SearchField
          fullWidth
          placeholder="Search by vendor name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: <Search sx={{ marginRight: '0.5rem', color: 'rgba(255, 255, 255, 0.5)' }} />,
            sx: {
              borderRadius: '12px',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              marginBottom: '2rem',
            },
          }}
        />
      </motion.div>
      
      <FuturisticTableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              '& th': {
                color: 'white',
                fontWeight: 600,
                fontSize: '0.9rem',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                borderBottom: '2px solid rgba(255, 255, 255, 0.1)',
              }
            }}>
              <TableCell>Status</TableCell>
              <TableCell>Vendor Name</TableCell>
              <TableCell>Document Type</TableCell>
              <TableCell>File Name</TableCell>
              <TableCell>File Size</TableCell>
              <TableCell>Upload Time</TableCell>
              <TableCell>Completion Time</TableCell>
              <TableCell>Duration</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <AnimatePresence>
              {filteredHistory.length === 0 ? (
                <motion.tr
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <TableRow>
                    <TableCell colSpan={9} align="center" sx={{ 
                      color: 'rgba(255, 255, 255, 0.6)',
                      padding: '4rem 2rem',
                      fontSize: '1.1rem',
                    }}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                        <History sx={{ fontSize: '3rem', color: 'rgba(255, 255, 255, 0.3)' }} />
                        <Typography variant="h6" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                          {searchTerm ? 'No matching history found' : 'No history found'}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.4)' }}>
                          {searchTerm ? 'Try adjusting your search terms' : 'Process documents to see history'}
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                </motion.tr>
              ) : (
                filteredHistory.map((item, index) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <TableRow
                      sx={{
                        '&:hover': {
                          backgroundColor: 'rgba(255, 255, 255, 0.02)',
                          transform: 'scale(1.01)',
                        },
                        transition: 'all 0.3s ease',
                        '& td': {
                          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                          color: 'white',
                          padding: '1rem 1.5rem',
                        }
                      }}
                    >
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          {getStatusIcon(item.status)}
                          <StatusChip
                            label={item.status}
                            status={item.status}
                            size="small"
                          />
                        </Box>
                      </TableCell>
                      <TableCell sx={{ fontWeight: 500 }}>
                        {item.vendorName}
                      </TableCell>
                      <TableCell>
                        <Chip 
                          label={item.documentType} 
                          size="small" 
                          sx={{ 
                            backgroundColor: 'rgba(255, 255, 255, 0.1)',
                            color: 'rgba(255, 255, 255, 0.8)',
                            borderRadius: '12px',
                          }} 
                        />
                      </TableCell>
                      <TableCell sx={{ maxWidth: '200px' }}>
                        <Typography 
                          variant="body2" 
                          sx={{ 
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            color: 'rgba(255, 255, 255, 0.8)',
                          }}
                        >
                          {item.fileName}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                          {item.fileSize}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                          {new Date(item.uploadTime).toLocaleString()}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                          {new Date(item.completionTime).toLocaleString()}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography 
                          variant="body2" 
                          sx={{ 
                            color: '#00ffaa',
                            fontWeight: 500,
                          }}
                        >
                          {item.processingDuration}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', gap: '0.5rem' }}>
                          <IconButton 
                            size="small" 
                            sx={{ 
                              backgroundColor: 'rgba(0, 255, 170, 0.1)',
                              color: '#00ffaa',
                              '&:hover': { backgroundColor: 'rgba(0, 255, 170, 0.2)' }
                            }}
                          >
                            <Visibility fontSize="small" />
                          </IconButton>
                          <IconButton 
                            size="small" 
                            sx={{ 
                              backgroundColor: 'rgba(0, 136, 255, 0.1)',
                              color: '#0088ff',
                              '&:hover': { backgroundColor: 'rgba(0, 136, 255, 0.2)' }
                            }}
                          >
                            <Download fontSize="small" />
                          </IconButton>
                          {item.status === 'ERROR' && (
                            <IconButton 
                              size="small" 
                              sx={{ 
                                backgroundColor: 'rgba(255, 193, 7, 0.1)',
                                color: '#ffc107',
                                '&:hover': { backgroundColor: 'rgba(255, 193, 7, 0.2)' }
                              }}
                            >
                              <ContentCopy fontSize="small" />
                            </IconButton>
                          )}
                        </Box>
                      </TableCell>
                    </TableRow>
                  </motion.tr>
                ))
              )}
            </AnimatePresence>
          </TableBody>
        </Table>
      </FuturisticTableContainer>
    </Box>
  );
};

export default HistorySection;