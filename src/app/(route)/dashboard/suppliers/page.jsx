"use client";

import React, { useMemo } from 'react';
import { MaterialReactTable } from 'material-react-table';
import { Box, Typography } from '@mui/material';

const SupplierDashboard = () => {
  // Define table columns
  const columns = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: 'ID',
        size: 80,
      },
      {
        accessorKey: 'companyName',
        header: 'Company Name',
        size: 150,
      },
      {
        accessorKey: 'email',
        header: 'Email',
        size: 200,
      },
      {
        accessorKey: 'phone',
        header: 'Phone',
        size: 130,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        size: 100,
      },
      {
        accessorKey: 'totalBookings',
        header: 'Total Bookings',
        size: 120,
      },
    ],
    []
  );

  // Sample data - replace with your actual data source
  const data = useMemo(
    () => [
      {
        id: 1,
        companyName: 'ABC Transport',
        email: 'abc@example.com',
        phone: '+1234567890',
        status: 'Active',
        totalBookings: 45,
      },
      {
        id: 2,
        companyName: 'XYZ Logistics',
        email: 'xyz@example.com',
        phone: '+0987654321',
        status: 'Active',
        totalBookings: 32,
      },
      {
        id: 3,
        companyName: 'Global Services',
        email: 'global@example.com',
        phone: '+1122334455',
        status: 'Pending',
        totalBookings: 18,
      },
    ],
    []
  );

  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Supplier Dashboard
      </Typography>

      <Box sx={{ marginTop: 3 }}>
        <MaterialReactTable
          columns={columns}
          data={data}
          enableColumnResizing
          enableColumnOrdering
          enablePagination
          enableSorting
          enableFiltering
          enableRowSelection
          enableGlobalFilter
          initialState={{
            pagination: { pageSize: 10, pageIndex: 0 },
            density: 'comfortable',
          }}
          muiTablePaperProps={{
            elevation: 2,
            sx: {
              borderRadius: '8px',
            },
          }}
          muiTableHeadCellProps={{
            sx: {
              fontWeight: 'bold',
              fontSize: '14px',
              backgroundColor: '#f5f5f5',
            },
          }}
        />
      </Box>
    </Box>
  );
};

export default SupplierDashboard;