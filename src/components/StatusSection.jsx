import React from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  LinearProgress,
  Chip,
  IconButton,
  styled
} from '@mui/material';
import {
  Visibility,
  Cancel,
  ContentCopy,
  PlayArrow,
  CheckCircle,
  Error,
  Schedule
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
  backgroundColor: status === 'IN_PROGRESS'
    ? 'rgba(0, 255, 170, 0.2)'
    : status === 'COMPLETED'
      ? 'rgba(0, 255, 170, 0.2)'
      : status === 'ERROR'
        ? 'rgba(255, 0, 0, 0.2)'
        : 'rgba(255, 193, 7, 0.2)',
  color: status === 'IN_PROGRESS'
    ? '#00ffaa'
    : status === 'COMPLETED'
      ? '#00ffaa'
      : status === 'ERROR'
        ? '#ff4444'
        : '#ffc107',
  border: `1px solid ${status === 'IN_PROGRESS'
    ? 'rgba(0, 255, 170, 0.3)'
    : status === 'COMPLETED'
      ? 'rgba(0, 255, 170, 0.3)'
      : status === 'ERROR'
        ? 'rgba(255, 0, 0, 0.3)'
        : 'rgba(255, 193, 7, 0.3)'}`,
  '& .MuiChip-label': {
    padding: '0 8px',
  },
}));

const ProgressBar = styled(LinearProgress)(({ theme }) => ({
  height: '8px',
  borderRadius: '4px',
  backgroundColor: 'rgba(255, 255, 255, 0.1)',
  '& .MuiLinearProgress-bar': {
    background: 'linear-gradient(90deg, #00ffaa, #0088ff)',
    borderRadius: '4px',
  },
}));

const statusColors = {
  IN_PROGRESS: 'primary',
  COMPLETED: 'success',
  ERROR: 'error',
  CANCELLED: 'warning',
};

const getStatusIcon = (status) => {
  switch (status) {
    case 'IN_PROGRESS':
      return <PlayArrow sx={{ fontSize: '1rem', color: '#00ffaa' }} />;
    case 'COMPLETED':
      return <CheckCircle sx={{ fontSize: '1rem', color: '#00ffaa' }} />;
    case 'ERROR':
      return <Error sx={{ fontSize: '1rem', color: '#ff4444' }} />;
    case 'CANCELLED':
      return <Schedule sx={{ fontSize: '1rem', color: '#ffc107' }} />;
    default:
      return null;
  }
};

const StatusSection = ({ processingQueue }) => {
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
          Processing Status
        </Typography>
        <Typography
          variant="h6"
          sx={{
            color: 'rgba(255, 255, 255, 0.7)',
            marginBottom: '3rem',
            fontWeight: 300,
          }}
        >
          Monitor your AI document processing in real-time
        </Typography>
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
              <TableCell>Upload Time</TableCell>
              <TableCell>Progress</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <AnimatePresence>
              {processingQueue.length === 0 ? (
                <motion.tr
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <TableRow>
                    <TableCell colSpan={7} align="center" sx={{
                      color: 'rgba(255, 255, 255, 0.6)',
                      padding: '4rem 2rem',
                      fontSize: '1.1rem',
                    }}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                        <Schedule sx={{ fontSize: '3rem', color: 'rgba(255, 255, 255, 0.3)' }} />
                        <Typography variant="h6" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                          No documents in processing queue
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.4)' }}>
                          Upload documents to start processing
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                </motion.tr>
              ) : (
                processingQueue.map((item, index) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <TableRow
                      component={motion.tr}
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
                            label={item.status.replace('_', ' ')}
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
                          {new Date(item.uploadTime).toLocaleString()}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ minWidth: '150px' }}>
                        {item.status === 'IN_PROGRESS' ? (
                          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <ProgressBar
                              variant="determinate"
                              value={parseInt(item.progress)}
                            />
                            <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                              {item.progress}
                            </Typography>
                          </Box>
                        ) : (
                          <Typography
                            variant="body2"
                            sx={{
                              color: item.status === 'COMPLETED' ? '#00ffaa' :
                                    item.status === 'ERROR' ? '#ff4444' : 'rgba(255, 255, 255, 0.6)',
                              fontWeight: 500,
                            }}
                          >
                            {item.progress}
                          </Typography>
                        )}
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
                          {item.status === 'IN_PROGRESS' && (
                            <IconButton
                              size="small"
                              sx={{
                                backgroundColor: 'rgba(255, 0, 0, 0.1)',
                                color: '#ff4444',
                                '&:hover': { backgroundColor: 'rgba(255, 0, 0, 0.2)' }
                              }}
                            >
                              <Cancel fontSize="small" />
                            </IconButton>
                          )}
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

export default StatusSection;