import React from 'react';
import './PreviewCards.css';

const GooglePreview = ({ title, description, url }) => {
  const displayUrl = url ? new URL(url).hostname : '';

  return (
    <div className="preview-card">
      <h3 className="preview-title">Google Search Preview</h3>
      <div className="google-preview">
        <div className="google-url">{displayUrl}</div>
        <div className="google-title">{title || 'No title available'}</div>
        <div className="google-description">
          {description || 'No meta description available'}
        </div>
      </div>
    </div>
  );
};

const FacebookPreview = ({ seoData, url }) => {
  const title = seoData.openGraph.title || seoData.title;
  const description = seoData.openGraph.description || seoData.description;
  const image = seoData.openGraph.image;
  const displayUrl = url ? new URL(url).hostname.toUpperCase() : '';

  return (
    <div className="preview-card">
      <h3 className="preview-title">Facebook Preview</h3>
      <div className="facebook-preview">
        {image && (
          <div className="facebook-image">
            <img src={image} alt="Facebook preview" onError={(e) => {
              e.target.style.display = 'none';
            }} />
          </div>
        )}
        <div className="facebook-content">
          <div className="facebook-url">{displayUrl}</div>
          <div className="facebook-title">{title || 'No title available'}</div>
          <div className="facebook-description">
            {description || 'No description available'}
          </div>
        </div>
      </div>
    </div>
  );
};

const TwitterPreview = ({ seoData, url }) => {
  const title = seoData.twitterCard.title || seoData.openGraph.title || seoData.title;
  const description = seoData.twitterCard.description || seoData.openGraph.description || seoData.description;
  const image = seoData.twitterCard.image || seoData.openGraph.image;
  const displayUrl = url ? new URL(url).hostname : '';

  return (
    <div className="preview-card">
      <h3 className="preview-title">Twitter Preview</h3>
      <div className="twitter-preview">
        {image && (
          <div className="twitter-image">
            <img src={image} alt="Twitter preview" onError={(e) => {
              e.target.style.display = 'none';
            }} />
          </div>
        )}
        <div className="twitter-content">
          <div className="twitter-title">{title || 'No title available'}</div>
          <div className="twitter-description">
            {description || 'No description available'}
          </div>
          <div className="twitter-url">{displayUrl}</div>
        </div>
      </div>
    </div>
  );
};

const PreviewCards = ({ seoData, url }) => {
  return (
    <div className="preview-cards">
      <GooglePreview
        title={seoData.title}
        description={seoData.description}
        url={url}
      />
      <FacebookPreview seoData={seoData} url={url} />
      <TwitterPreview seoData={seoData} url={url} />
    </div>
  );
};

export default PreviewCards;
