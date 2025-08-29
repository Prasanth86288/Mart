import './index.css'

const NotFound = () => (
  <div className="not-found-container">
    <div className="not-found-content-container">
      <picture>
        <source srcSet="https://res.cloudinary.com/dxvadraky/image/upload/v1747054071/not_found_md_ox0qvx.png" />
        <img
          src="https://res.cloudinary.com/dxvadraky/image/upload/v1747054070/not_found_ds9emj.png"
          alt="not found"
          className="not-found-image"
        />
      </picture>
      <h1 className="not-found-heading">Page Not Found</h1>
      <p className="not-found-text">
        We are sorry, the page you requested could not be found
      </p>
    </div>
  </div>
)

export default NotFound
