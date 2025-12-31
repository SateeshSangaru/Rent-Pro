import { AppBar, Toolbar, Typography, Button, Box, Container, Link } from "@mui/material";
import { useModal } from "../modal_sytems/DynamicModal";
export default function Navbar() {
    const { openModal } = useModal();
    const handleLogin = () => {
        openModal({
        type: 'form',
        size: 'sm',
        title: 'Login',
        fields: [
            { name: 'email', label: 'Email', type: 'email', required: true },
            { name: 'password', label: 'Password', type: 'password', required: true }
        ],
        onSubmit: (data) => {
            // Handle login
            console.log('Login data:', data);
        }
        });
    };
    const handleDocumentation = () => {
        openModal({
      type: 'table',
      size: 'lg',
      title: 'Information and Documentation',
      message: 'Here are all registered users',
      data: [
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User' },
      ],
      columns: [
        { id: 'id', label: 'ID', field: 'id' },
        { id: 'name', label: 'Name', field: 'name' },
        { id: 'email', label: 'Email', field: 'email' },
        { id: 'role', label: 'Role', field: 'role' },
      ]
    });
    };
    return (
        <AppBar position="sticky" sx={{ backgroundColor: '#1976d2' }}>
            <Container maxWidth="lg">
                <Toolbar disableGutters>
                    {/* Logo/Brand */}
                    <Typography
                        variant="h6"
                        sx={{
                        flexGrow: 1,
                        color: 'white',
                        fontWeight: 'bold',
                        cursor: 'pointer'
                        }}
                    >
                        <Link href="/" color="inherit" sx={{textDecoration: 'none'}}>
                            RentPro
                        </Link>
                    </Typography>

                    {/* Navigation Links */}
                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <Link href="/services" color="inherit" sx={{textDecoration: 'none'}}>
                            Services
                        </Link>

                        <Link href="about-us" color="inherit" sx={{textDecoration: 'none'}}>
                            About Us
                        </Link>
                        <Link href="contact-us" color="inherit" sx={{textDecoration: 'none'}}>
                            Contact Us
                        </Link>
                        <Link href="#" color="inherit" sx={{textDecoration: 'none'}} onClick={handleLogin}>
                            Login
                        </Link>
                        {/* <Link href="#" color="inherit" sx={{textDecoration: 'none'}} onClick={handleDocumentation}>
                            Documentation
                        </Link> */}
                        <Link href="/save-later" color="inherit" sx={{textDecoration: 'none'}}>
                            See Later
                        </Link>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
}