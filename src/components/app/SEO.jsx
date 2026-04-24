// SEO.jsx
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, image }) => {
  const defaultTitle = "Aung Myint Myat | Jr. Full Stack Developer";
  const defaultDesc = "A developer who enjoys diving into official documentation.";

  return (
    <Helmet>
      <title>{title ? `${title} | Aung Myint Myat` : defaultTitle}</title>
      <meta name="description" content={description || defaultDesc} />

      {/* Social Media Tags */}
      <meta property="og:title" content={title || defaultTitle} />
      <meta property="og:image" content={image || "/default-og-image.jpg"} />
    </Helmet>
  );
};

export default SEO;