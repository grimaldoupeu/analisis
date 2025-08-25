      import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  TextField,
  Grid,
  Card,
  CardContent,
  IconButton,
  Alert
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon, Calculate as CalculateIcon } from '@mui/icons-material';
import './App.css';

function App() {
  const [intervals, setIntervals] = useState([
    { id: 1, lower: 20, upper: 30, frequency: 20 }
  ]);
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');

  const addInterval = () => {
    const newId = intervals.length ? Math.max(...intervals.map(i => i.id)) + 1 : 1;
    const last = intervals[intervals.length - 1];
    const suggestedLower = last ? last.upper : 0;
    const suggestedUpper = last ? last.upper + (last.upper - last.lower || 10) : 10;
    const newInterval = {
      id: newId,
      lower: suggestedLower,
      upper: suggestedUpper,
      frequency: 0
    };
    setIntervals([...intervals, newInterval]);
  };

  const removeInterval = (id) => {
    if (intervals.length > 1) {
      setIntervals(intervals.filter(interval => interval.id !== id));
    }
  };

  const updateInterval = (id, field, value) => {
    setIntervals(intervals.map(interval =>
      interval.id === id ? { ...interval, [field]: parseFloat(value) || 0 } : interval
    ));
  };

  const getCumulativeAtIndex = (idx) => {
    let sum = 0;
    for (let i = 0; i <= idx; i++) sum += Number(intervals[i].frequency) || 0;
    return sum;
  };

  const calculateStatistics = () => {
    try {
      // Validaciones básicas
      for (const it of intervals) {
        if (isNaN(it.lower) || isNaN(it.upper) || isNaN(it.frequency)) {
          setError('Hay valores no numéricos.');
          return;
        }
        if (it.upper <= it.lower) {
          setError('Cada intervalo debe tener límite superior > límite inferior.');
          return;
        }
        if ((Number(it.frequency) || 0) < 0) {
          setError('Las frecuencias no pueden ser negativas.');
          return;
        }
      }

      const totalFrequency = intervals.reduce((sum, interval) => sum + (Number(interval.frequency) || 0), 0);
      if (totalFrequency === 0) {
        setError('Por favor ingresa frecuencias válidas');
        return;
      }

      // Ordenar por límite inferior por si acaso
      const sorted = [...intervals].sort((a, b) => a.lower - b.lower);

      // Calcular marcas de clase y acumuladas locales
      const classMarks = sorted.map(interval => (interval.lower + interval.upper) / 2);
      const cumulatives = sorted.map((_, i) => sorted.slice(0, i + 1).reduce((s, r) => s + (Number(r.frequency) || 0), 0));

      // Media
      const mean = sorted.reduce((sum, interval, index) => 
        sum + (classMarks[index] * (Number(interval.frequency) || 0)), 0) / totalFrequency;

      const findPercentile = (position) => {
        for (let i = 0; i < sorted.length; i++) {
          const cum = cumulatives[i];
          const freq = Number(sorted[i].frequency) || 0;
          if (cum >= position && freq > 0) {
            const L = sorted[i].lower;
            const c = sorted[i].upper - sorted[i].lower;
            const Fprev = cum - freq;
            return L + ((position - Fprev) / freq) * c;
          }
        }
        return sorted[sorted.length - 1].upper;
      };

      // Cuartiles
      const q1 = findPercentile(totalFrequency * 0.25);
      const q2 = findPercentile(totalFrequency * 0.5);
      const q3 = findPercentile(totalFrequency * 0.75);

      // Deciles
      const deciles = Array.from({ length: 9 }, (_, i) => findPercentile(totalFrequency * ((i + 1) / 10)));

      // Percentiles cada 10
      const percentiles = Array.from({ length: 9 }, (_, k) => {
        const p = (k + 1) * 10;
        return { percentile: p, value: findPercentile(totalFrequency * (p / 100)) };
      });

      setResults({ totalFrequency, mean, q1, q2, q3, deciles, percentiles });
      setError('');
    } catch (err) {
      setError('Error en el cálculo: ' + err.message);
    }
  };

  const totalFi = intervals.reduce((sum, interval) => sum + (Number(interval.frequency) || 0), 0);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }} className="main-container">
      <Typography variant="h3" component="h1" gutterBottom align="center" className="main-title">
        Calculadora de Estadística Descriptiva
      </Typography>

      <Typography variant="h5" gutterBottom align="center" className="subtitle">
        Tabla de Frecuencias - Cuartiles, Deciles y Percentiles
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Card sx={{ mb: 3 }} className="input-card">
        <CardContent>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="h6">Tabla de Frecuencias</Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={addInterval}
            >
              Agregar Intervalo
            </Button>
          </Box>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', backgroundColor: 'primary.main' }}>Intervalo</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', backgroundColor: 'primary.main' }}>Marca de Clase</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', backgroundColor: 'primary.main' }}>Frecuencia (fi)</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', backgroundColor: 'primary.main' }}>Frecuencia Acumulada (Fi)</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', backgroundColor: 'primary.main' }}>Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {intervals.map((interval, index) => (
                  <TableRow key={interval.id} sx={{ backgroundColor: index % 2 === 0 ? 'grey.50' : 'white' }}>
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={1}>
                        <TextField
                          size="small"
                          type="number"
                          value={interval.lower}
                          onChange={(e) => updateInterval(interval.id, 'lower', e.target.value)}
                          sx={{ width: 80 }}
                        />
                        <Typography>≤ x &lt;</Typography>
                        <TextField
                          size="small"
                          type="number"
                          value={interval.upper}
                          onChange={(e) => updateInterval(interval.id, 'upper', e.target.value)}
                          sx={{ width: 80 }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {((Number(interval.lower) + Number(interval.upper)) / 2).toFixed(2)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <TextField
                        size="small"
                        type="number"
                        value={interval.frequency}
                        onChange={(e) => updateInterval(interval.id, 'frequency', e.target.value)}
                        sx={{ width: 100 }}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight="bold">
                        {getCumulativeAtIndex(index)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <IconButton
                        onClick={() => removeInterval(interval.id)}
                        disabled={intervals.length === 1}
                        color="error"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow className="total-row">
                  <TableCell>
                    <Typography variant="body2" fontWeight="bold">TOTAL</Typography>
                  </TableCell>
                  <TableCell></TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight="bold">
                      {totalFi}
                    </Typography>
                  </TableCell>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      <Box display="flex" justifyContent="center" mb={3}>
        <Button
          variant="contained"
          size="large"
          startIcon={<CalculateIcon />}
          onClick={calculateStatistics}
          className="calculate-button"
        >
          Calcular Estadísticas
        </Button>
      </Box>

      {results && (
        <>
          <div className="section-divider"></div>
          
          <Grid container spacing={4} className="results-section">
            {/* Cuartiles */}
            <Grid item xs={12} md={6}>
              <Card className="quartiles-card">
                <CardContent>
                  <Typography variant="h6" gutterBottom color="primary" sx={{ mb: 3 }}>
                    📊 Cuartiles
                  </Typography>
                  <Box display="flex" justifyContent="space-around" gap={2}>
                    <Box textAlign="center" className="quartile-item">
                      <Typography variant="h4" className="quartile-q1">Q₁</Typography>
                      <Typography variant="h6" fontWeight="bold">{results.q1.toFixed(2)}</Typography>
                      <Typography variant="caption" color="text.secondary">Primer Cuartil</Typography>
                    </Box>
                    <Box textAlign="center" className="quartile-item">
                      <Typography variant="h4" className="quartile-q2">Q₂</Typography>
                      <Typography variant="h6" fontWeight="bold">{results.q2.toFixed(2)}</Typography>
                      <Typography variant="caption" color="text.secondary">Mediana</Typography>
                    </Box>
                    <Box textAlign="center" className="quartile-item">
                      <Typography variant="h4" className="quartile-q3">Q₃</Typography>
                      <Typography variant="h6" fontWeight="bold">{results.q3.toFixed(2)}</Typography>
                      <Typography variant="caption" color="text.secondary">Tercer Cuartil</Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Deciles */}
            <Grid item xs={12} md={6}>
              <Card className="deciles-card">
                <CardContent>
                  <Typography variant="h6" gutterBottom color="primary" sx={{ mb: 3 }}>
                    📈 Deciles
                  </Typography>
                  <Grid container spacing={2}>
                    {results.deciles.map((decile, index) => (
                      <Grid item xs={4} key={index}>
                        <Box textAlign="center" className="decile-item">
                          <Typography variant="body2" color="text.secondary" fontWeight="bold">
                            D{index + 1}
                          </Typography>
                          <Typography variant="body1" fontWeight="bold" color="primary">
                            {decile.toFixed(2)}
                          </Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            {/* Percentiles */}
            <Grid item xs={12}>
              <Card className="percentiles-card">
                <CardContent>
                  <Typography variant="h6" gutterBottom color="primary" sx={{ mb: 3 }}>
                    🎯 Percentiles
                  </Typography>
                  <Grid container spacing={2}>
                    {results.percentiles.map((percentile) => (
                      <Grid item xs={2} key={percentile.percentile}>
                        <Box textAlign="center" className="percentile-item">
                          <Typography variant="body2" color="text.secondary" fontWeight="bold">
                            P{percentile.percentile}
                          </Typography>
                          <Typography variant="body1" fontWeight="bold" color="primary">
                            {percentile.value.toFixed(2)}
                          </Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            {/* Resumen Estadístico */}
            <Grid item xs={12}>
              <Card className="summary-card">
                <CardContent>
                  <Typography variant="h6" gutterBottom color="primary" sx={{ mb: 3 }}>
                    📋 Resumen Estadístico
                  </Typography>
                  <Grid container spacing={3}>
                    <Grid item xs={6} md={3}>
                      <Box textAlign="center" className="summary-item">
                        <Typography variant="body2" color="text.secondary" fontWeight="bold">
                          Total de Datos
                        </Typography>
                        <Typography variant="h5" fontWeight="bold" color="primary">
                          {results.totalFrequency}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} md={3}>
                      <Box textAlign="center" className="summary-item">
                        <Typography variant="body2" color="text.secondary" fontWeight="bold">
                          Media
                        </Typography>
                        <Typography variant="h5" fontWeight="bold" color="primary">
                          {results.mean.toFixed(2)}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} md={3}>
                      <Box textAlign="center" className="summary-item">
                        <Typography variant="body2" color="text.secondary" fontWeight="bold">
                          Rango Intercuartílico
                        </Typography>
                        <Typography variant="h5" fontWeight="bold" color="primary">
                          {(results.q3 - results.q1).toFixed(2)}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} md={3}>
                      <Box textAlign="center" className="summary-item">
                        <Typography variant="body2" color="text.secondary" fontWeight="bold">
                          Mediana
                        </Typography>
                        <Typography variant="h5" fontWeight="bold" color="primary">
                          {results.q2.toFixed(2)}
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </>
      )}
    </Container>
  );
}

export default App;
