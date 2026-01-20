import { useState } from 'react'

function ProductCard({ product, updateProduct }) {
	const [editMode, setEditMode] = useState(false)

	const onTitleUpdate = (e) => {
		updateProduct({ ...product, name: e.target.value.trim() })
		setEditMode(false)
	}

	return (
		<div className='product-card'>
			<div className='title'>
				{editMode ? (
					<input type='text' defaultValue={product.name} onBlur={onTitleUpdate} />
				) : (
					<>
						{product.name} - <span onClick={() => setEditMode((prev) => !prev)}>Edit</span>
					</>
				)}
			</div>
			<div className='description'>
				{product.id}
				Sample description for {product.name}.
			</div>
		</div>
	)
}

export default ProductCard
