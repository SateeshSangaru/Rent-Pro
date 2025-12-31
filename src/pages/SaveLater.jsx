import { Typography, IconButton, Tooltip } from "@mui/material";
import { DataGrid } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DeleteIcon from '@mui/icons-material/Delete';
import { useModal } from './../modal_sytems/DynamicModal';

const paginationModel = { page: 0, pageSize: 5 };

export default function SaveLater() {
    const { openModal } = useModal();

    const handleView = (property) => {
        openModal({
            type: 'text',
            size: 'lg',
            title: `${property.propertyName} - Details`,
            content: `Property Type: ${property.type}
            Location: ${property.location}
            Price: ${property.price}
            Bedrooms: ${property.bedrooms}
            Bathrooms: ${property.bathrooms}
            Area: ${property.area}
            Status: ${property.status}
            Description:
            ${property.description}`,
            buttons: [
                { label: 'Close', variant: 'secondary' },
                { 
                    label: 'Contact Owner', 
                    variant: 'primary',
                    onClick: () => {
                        alert(`Contacting owner for ${property.propertyName}`);
                    }
                }
            ]
        });
    };

    const handleRemove = (property) => {
        openModal({
            type: 'text',
            size: 'sm',
            title: 'Remove Property',
            content: `Are you sure you want to remove "${property.propertyName}" from your saved list?`,
            showCloseButton: false,
            buttons: [
                { label: 'Cancel', variant: 'secondary' },
                { 
                    label: 'Remove', 
                    variant: 'error',
                    onClick: () => {
                        console.log('Removing property:', property.id);
                        alert(`"${property.propertyName}" removed from saved list`);
                    }
                }
            ]
        });
    };

    const columns = [
        { field: 'id', headerName: 'S.No', width: 70 },  // ✅ Changed from 'ID' to 'S.No'
        { field: 'propertyName', headerName: 'Property Name', width: 200 },
        { field: 'type', headerName: 'Type', width: 120 },
        { field: 'location', headerName: 'Location', width: 180 },
        {
            field: 'price',
            headerName: 'Price',
            width: 130,
            valueFormatter: (value) => `₹${value.toLocaleString()}`,
        },
        {
            field: 'bedrooms',
            headerName: 'Beds',
            type: 'number',
            width: 80,
        },
        {
            field: 'status',
            headerName: 'Status',
            width: 120,
        },
        {
            field: 'actions',
            headerName: 'Actions',
            width: 120,
            sortable: false,
            renderCell: (params) => (
                <div style={{ display: 'flex', gap: '8px' }}>
                    <Tooltip title="View Details">
                        <IconButton
                            color="primary"
                            size="small"
                            onClick={() => handleView(params.row)}
                        >
                            <VisibilityIcon />
                        </IconButton>
                    </Tooltip>
                    <Tooltip title="Remove">
                        <IconButton
                            color="error"
                            size="small"
                            onClick={() => handleRemove(params.row)}
                        >
                            <DeleteIcon />
                        </IconButton>
                    </Tooltip>
                </div>
            ),
        },
    ];

    const rows = [
        {
            id: 1,
            propertyName: 'Sunrise Apartments',
            type: 'Apartment',
            location: 'Koramangala, Bangalore',
            price: 25000,
            bedrooms: 2,
            bathrooms: 2,
            area: '1200 sq ft',
            status: 'Available',
            description: 'Beautiful 2BHK apartment with modern amenities, parking, and 24/7 security.',
        },
        {
            id: 2,
            propertyName: 'Green Villa',
            type: 'Villa',
            location: 'Whitefield, Bangalore',
            price: 55000,
            bedrooms: 3,
            bathrooms: 3,
            area: '2500 sq ft',
            status: 'Available',
            description: 'Spacious villa with garden, swimming pool, and premium facilities.',
        },
        {
            id: 3,
            propertyName: 'City Center Studio',
            type: 'Studio',
            location: 'MG Road, Bangalore',
            price: 18000,
            bedrooms: 1,
            bathrooms: 1,
            area: '600 sq ft',
            status: 'Available',
            description: 'Cozy studio apartment perfect for bachelors, close to metro station.',
        },
        {
            id: 4,
            propertyName: 'Royal Residency',
            type: 'Apartment',
            location: 'Indiranagar, Bangalore',
            price: 35000,
            bedrooms: 3,
            bathrooms: 2,
            area: '1800 sq ft',
            status: 'Available',
            description: 'Premium 3BHK with balcony, modular kitchen, and gym facilities.',
        },
        {
            id: 5,
            propertyName: 'Tech Park Housing',
            type: 'Apartment',
            location: 'Electronic City, Bangalore',
            price: 22000,
            bedrooms: 2,
            bathrooms: 2,
            area: '1100 sq ft',
            status: 'Reserved',
            description: 'Near tech parks, furnished apartment with power backup.',
        },
        {
            id: 6,
            propertyName: 'Lake View Cottage',
            type: 'House',
            location: 'Sarjapur Road, Bangalore',
            price: 45000,
            bedrooms: 4,
            bathrooms: 3,
            area: '3000 sq ft',
            status: 'Available',
            description: 'Independent house with lake view, spacious lawn, and parking for 3 cars.',
        },
        {
            id: 7,
            propertyName: 'Metro Heights',
            type: 'Apartment',
            location: 'JP Nagar, Bangalore',
            price: 28000,
            bedrooms: 2,
            bathrooms: 2,
            area: '1300 sq ft',
            status: 'Available',
            description: 'Close to metro, schools, and shopping centers. Pet-friendly.',
        },
        {
            id: 8,
            propertyName: 'Garden Bliss',
            type: 'Villa',
            location: 'Hennur Road, Bangalore',
            price: 60000,
            bedrooms: 4,
            bathrooms: 4,
            area: '3500 sq ft',
            status: 'Available',
            description: 'Luxurious villa with private garden, home theater, and smart home features.',
        },
        {
            id: 9,
            propertyName: 'Budget Stay',
            type: 'Studio',
            location: 'BTM Layout, Bangalore',
            price: 15000,
            bedrooms: 1,
            bathrooms: 1,
            area: '500 sq ft',
            status: 'Available',
            description: 'Affordable studio with basic amenities, suitable for single occupancy.',
        },
    ];

    return (
        <div className="savelater-container container-styles">
            <Typography className="page-heading" variant="h5">
                Saved Properties
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
                Hey Sat Dev, here are the properties you've saved for later
            </Typography>
            <Paper sx={{ height: 500, width: '100%' }}>
                <DataGrid
                    rows={rows}
                    columns={columns}
                    initialState={{ pagination: { paginationModel } }}
                    pageSizeOptions={[5, 10, 25]}
                    // ✅ REMOVED: checkboxSelection
                    sx={{ border: 0 }}
                    disableRowSelectionOnClick
                />
            </Paper>
        </div>
    );
}