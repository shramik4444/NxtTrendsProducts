// Write your code here

import {Component} from 'react'
import Cookies from 'js-cookie'
import SimilarProductItem from '../SimilarProductItem'

import './index.css'

class ProductItemDetails extends Component {
  state = {productslist: [], similaritemlist: []}

  componentDidMount() {
    this.getdetails()
  }

  getdetails = async () => {
    const {productslist, similaritemlist} = this.state
    const {match} = this.props
    const {params} = match
    const {id} = params
    console.log('id --->', id)
    const url = `https://apis.ccbp.in/products/${id}`
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, options)

    if (response.ok === true) {
      const data = await response.json()
      const changedData = {
        availability: data.availability,
        id: data.id,
        brand: data.brand,
        description: data.description,
        imageUrl: data.image_url,
        price: data.price,
        rating: data.rating,
        style: data.style,
        totalReviews: data.total_reviews,
        title: data.title,
        similarProducts: data.similar_products.map(each => ({
          imageUrl: each.image_url,
          totalReviews: each.total_reviews,
          availability: each.availability,
          id: each.id,
          brand: each.brand,
          description: each.description,
          price: each.price,
          rating: each.rating,
          style: each.style,
          title: each.title,
        })),
      }
      const {similarProducts} = changedData
      this.setState({
        productslist: changedData,
        similaritemlist: similarProducts,
      })
      console.log('original data --->>>>', data)
      console.log('responsedata ------>', changedData)
    }
  }

  render() {
    const {productslist, similaritemlist} = this.state
    const {
      description,
      style,
      price,
      title,
      brand,
      imageUrl,
      rating,
      totalReviews,
      id,
      availability,
    } = productslist
    console.log('productslist --------', typeof productslist)
    return (
      <>
        <div className="main-cont">
          <div>
            <img className="img-style" src={imageUrl} />
          </div>
          <div className="content">
            <h1>{title}</h1>
            <p>{price}</p>
            <p>{description}</p>
            <p>{availability}</p>
            <p>{brand}</p>
            <button>ADD TO CART</button>
          </div>
        </div>
        <div>
          <h1>Similar Jobs</h1>
          <ul>
            {similaritemlist.map(each => (
              <SimilarProductItem det={each} />
            ))}
          </ul>
        </div>
      </>
    )
  }
}

export default ProductItemDetails
