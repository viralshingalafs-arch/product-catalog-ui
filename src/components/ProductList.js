import { useState, useEffect, useRef } from 'react'
// import { Container, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, CircularProgress, Alert, Box, Button, Snackbar } from '@mui/material'
import { Container, Alert, Box, Button, Snackbar } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import { fetchProducts, createProduct } from '../services/productService'
import CreateProductModal from './CreateProductModal'
import ProductCard from './ProductCard'

function ProductList() {
	// Staic products
	const [products, setProducts] = useState([
		{
			id: 1,
			name: 'Rustic Wool Hat',
			description: 'A stylish wool hat perfect for winter.'
		},
		{
			id: 2,
			name: 'Gorgeous Wooden Computer',
			description: 'A sleek wooden computer with modern specs.'
		},
		{
			id: 3,
			name: 'Intelligent Linen Pants',
			description: 'Comfortable linen pants for everyday wear.'
		}
	])
	const [loading, setLoading] = useState(true)
	// const [error, setError] = useState(null)
	const [modalOpen, setModalOpen] = useState(false)
	const [createLoading, setCreateLoading] = useState(false)
	const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })
	const hasFetchedRef = useRef(false)

	useEffect(() => {
		if (hasFetchedRef.current) {
			return
		}

		hasFetchedRef.current = true

		// const loadProducts = async () => {
		// 	try {
		// 		setLoading(true)
		// 		setError(null)
		// 		const data = await fetchProducts()
		// 		setProducts(data)
		// 	} catch (err) {
		// 		setError('Failed to load products. Please try again later.')
		// 		console.error('Error loading products:', err)
		// 	} finally {
		// 		setLoading(false)
		// 	}
		// }

		// loadProducts()
	}, [])

	const handleOpenModal = () => {
		setModalOpen(true)
	}

	const handleCloseModal = () => {
		setModalOpen(false)
	}

	const handleCreateProduct = async (name) => {
		try {
			setCreateLoading(true)
			await createProduct({ name })

			setSnackbar({
				open: true,
				message: 'Product created successfully!',
				severity: 'success'
			})

			handleCloseModal()

			setLoading(true)
			const data = await fetchProducts()
			setProducts(data)
			setLoading(false)
		} catch (err) {
			setSnackbar({
				open: true,
				message: err.response?.data?.message || 'Failed to create product. Please try again.',
				severity: 'error'
			})
		} finally {
			setCreateLoading(false)
		}
	}

	const handleCloseSnackbar = () => {
		setSnackbar({ ...snackbar, open: false })
	}

	// if (loading) {
	// 	return (
	// 		<Container maxWidth='md'>
	// 			<Box display='flex' justifyContent='center' alignItems='center' minHeight='200px'>
	// 				<CircularProgress />
	// 			</Box>
	// 		</Container>
	// 	)
	// }

	// if (error) {
	// 	return (
	// 		<Container maxWidth='md'>
	// 			<Alert severity='error' sx={{ mt: 2 }}>
	// 				{error}
	// 			</Alert>
	// 		</Container>
	// 	)
	// }

	const updateProduct = (product) => {
		const filteredProduct = products.find((p) => p.id === product.id)
		const updatedProduct = products.map((p) => {
			if (p.id === filteredProduct.id) {
				return product
			}
			return p
		})
		setProducts(updatedProduct)
	}

	return (
		<Container maxWidth='md'>
			<Box sx={{ mb: 2, display: 'flex', justifyContent: 'flex-end' }}>
				<Button variant='contained' startIcon={<AddIcon />} onClick={handleOpenModal} disabled={loading}>
					Create Product
				</Button>
			</Box>

			{products.map((product) => (
				<ProductCard key={product.id} product={product} updateProduct={updateProduct} />
			))}

			{/* <TableContainer component={Paper}>
				<Table>
					<TableHead>
						<TableRow>
							<TableCell>ID</TableCell>
							<TableCell>Product Name</TableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						{products.map((product) => (
							<TableRow
								key={product.id}
								sx={{
									'&:hover': {
										bgcolor: 'action.hover'
									}
								}}
							>
								<TableCell>{product.id}</TableCell>
								<TableCell>{product.name}</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</TableContainer> */}

			<CreateProductModal open={modalOpen} onClose={handleCloseModal} onSubmit={handleCreateProduct} loading={createLoading} />

			<Snackbar open={snackbar.open} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
				<Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
					{snackbar.message}
				</Alert>
			</Snackbar>
		</Container>
	)
}

export default ProductList
