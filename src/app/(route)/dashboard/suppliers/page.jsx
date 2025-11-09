"use client";

import React, { useMemo } from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon, Visibility as ViewIcon } from '@mui/icons-material';
import Table from '@/components/core/Table';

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
      {
        id: 4,
        companyName: 'Fast Delivery Co',
        email: 'fast@example.com',
        phone: '+5566778899',
        status: 'Active',
        totalBookings: 67,
      },
      {
        id: 5,
        companyName: 'Elite Transport',
        email: 'elite@example.com',
        phone: '+9988776655',
        status: 'Inactive',
        totalBookings: 12,
      },
    ],
    []
  );

  // Handle row actions
  const handleView = (row) => {
    console.log('View:', row.original);
    // Add your view logic here
  };

  const handleEdit = (row) => {
    console.log('Edit:', row.original);
    // Add your edit logic here
  };

  const handleDelete = (row) => {
    console.log('Delete:', row.original);
    // Add your delete logic here
  };

  // Render row actions
  const renderRowActions = ({ row }) => (
    <Box sx={{ display: 'flex', gap: 1 }}>
      <IconButton
        size="small"
        onClick={() => handleView(row)}
        title="View"
        sx={{ color: '#1976d2' }}
      >
        <ViewIcon fontSize="small" />
      </IconButton>
      <IconButton
        size="small"
        onClick={() => handleEdit(row)}
        title="Edit"
        sx={{ color: '#ed6c02' }}
      >
        <EditIcon fontSize="small" />
      </IconButton>
      <IconButton
        size="small"
        onClick={() => handleDelete(row)}
        title="Delete"
        sx={{ color: '#d32f2f' }}
      >
        <DeleteIcon fontSize="small" />
      </IconButton>
    </Box>
  );

  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Supplier Dashboard
      </Typography>

      <Box sx={{ marginTop: 3 }}>
        <Table
          columns={columns}
          data={data}
          enableTopToolbar={true}
          enableColumnFilters={true}
          enableColumnActions={true}
          enableRowSelection={true}
          enableRowActions={true}
          renderRowActions={renderRowActions}
          positionActionsColumn="last"
          enablePagination={false}
        />
      </Box>
    </Box>
  );
};

export default SupplierDashboard;