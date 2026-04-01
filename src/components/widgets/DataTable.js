import React, { useMemo, useState } from 'react';
import {
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Typography,
  TablePagination,
  Box,
} from '@mui/material';

const DataTable = ({
  columns,
  data,
  pageSizeOptions = [5, 10, 25],
  sx = {},
}) => {
  const [order, setOrder] = useState('asc');
  const [orderBy, setOrderBy] = useState(columns[0]?.field || '');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(pageSizeOptions[0]);

  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const sortedData = useMemo(() => {
    return [...data].sort((a, b) => {
      let aValue = a[orderBy];
      let bValue = b[orderBy];
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }
      if (aValue < bValue) return order === 'asc' ? -1 : 1;
      if (aValue > bValue) return order === 'asc' ? 1 : -1;
      return 0;
    });
  }, [order, orderBy, data]);

  const pageData = sortedData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Box sx={{ width: '100%' }}>
      <TableContainer 
        component={Paper}
        elevation={0}
        sx={{ 
          borderRadius: 3,
          border: '1px solid #E2E8F0',
          ...sx
        }}
      >
        <Table aria-label="data table" size="medium">
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.field}
                  align={column.numeric ? 'right' : 'left'}
                  sortDirection={orderBy === column.field ? order : false}
                  onClick={(event) => column.sortable !== false && handleRequestSort(event, column.field)}
                  sx={{
                    cursor: column.sortable !== false ? 'pointer' : 'default',
                    backgroundColor: '#F8FAFC',
                    fontWeight: 600,
                    color: '#0F172A',
                    fontSize: '0.875rem',
                    borderBottom: '2px solid #E2E8F0',
                    py: 2
                  }}
                >
                  {column.header}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {pageData.map((row, index) => (
              <TableRow
                key={row.id || index}
                sx={{ 
                  '&:hover': { backgroundColor: '#F0F9FF' },
                  backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#FAFCFF',
                  transition: 'background-color 0.2s ease',
                  '&:last-child td': {
                    borderBottom: 0
                  }
                }}
              >
                {columns.map((column) => {
                  const value = row[column.field];
                  
                  if (column.field === 'severity') {
                    const severityColors = {
                      error: '#EF4444',
                      warning: '#F59E0B',
                      info: '#6B7280',
                      success: '#10B981'
                    };
                    const severityValue = row['severity'] || 'info';
                    return (
                      <TableCell
                        key={`${column.field}-${index}`}
                        align={column.numeric ? 'right' : 'left'}
                        sx={{ 
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          backgroundColor: severityColors[severityValue] + '15',
                          color: severityColors[severityValue],
                          fontWeight: 600,
                          borderBottom: '1px solid #F1F5F9'
                        }}
                      >
                        {value}
                      </TableCell>
                    );
                  }
                  
                  return (
                    <TableCell
                      key={`${column.field}-${index}`}
                      align={column.numeric ? 'right' : 'left'}
                      sx={{ 
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        color: '#374151',
                        fontSize: '0.875rem',
                        borderBottom: '1px solid #F1F5F9',
                        py: 1.5
                      }}
                    >
                      {column.numeric && typeof value === 'number' ? value.toLocaleString() : value}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
            {pageData.length === 0 && (
              <TableRow>
                <TableCell colSpan={columns.length} sx={{ textAlign: 'center', py: 6, color: '#64748B' }}>
                  <Typography variant="body1" color="text.secondary">
                    No data found
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={pageSizeOptions}
        component="div"
        count={sortedData.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        sx={{
          borderTop: '1px solid #E2E8F0',
          backgroundColor: '#F8FAFC',
          '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
            color: '#64748B',
            fontSize: '0.875rem'
          }
        }}
      />
    </Box>
  );
};

export default DataTable;