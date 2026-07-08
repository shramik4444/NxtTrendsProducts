// Write your code here
const SimilarProductItem = props => {
  const {det} = props
  console.log('det ----->', det)
  const {imageUrl, description} = det
  return (
    <li>
      <img src={imageUrl} />
      <h1>{description}</h1>
    </li>
  )
}
export default SimilarProductItem
