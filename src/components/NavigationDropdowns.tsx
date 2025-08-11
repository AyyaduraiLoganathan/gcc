import { useState } from 'react';
import { Link } from 'react-router-dom';

interface DropdownItem {
  label: string;
  items?: {
    title?: string;
    subtitle?: string;
    links: {
      label: string;
      url: string;
      isHeader?: boolean;
    }[];
  }[];
  directLink?: string;
}

export default function NavigationDropdowns() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const dropdowns: Record<string, DropdownItem> = {
    'SERVICES': {
      label: 'SERVICES',
      items: [
        {
          title: 'Digital Marketing',
          links: [
            { label: 'Digital Marketing Strategy Development', url: '#' },
            { label: 'Franchise Digital Marketing', url: '#' },
            { label: 'Enterprise Digital Marketing', url: '#' },
          ]
        },
        {
          title: 'Search Engine Optimization (SEO)',
          links: [
            { label: 'Local SEO', url: '#' },
            { label: 'Technical SEO', url: '#' },
            { label: 'AI SEO Services', url: '#' },
            { label: 'Franchise SEO', url: '#' },
            { label: 'Enterprise SEO', url: '#' },
            { label: 'SEO Audits', url: '#' },
            { label: 'Franchise SEO Audit', url: '#' },
            { label: 'Enterprise SEO Audit', url: '#' },
          ]
        },
        {
          title: 'CRO Services',
          links: [
            { label: 'CRO Audits', url: '#' },
            { label: 'User Experience Testing', url: '#' },
            { label: 'User Behavior Analytics', url: '#' },
          ]
        },
        {
          title: 'Pay Per Click (PPC) Marketing',
          links: [
            { label: 'Search Engine Marketing (SEM)', url: '#' },
            { label: 'Google Ads Management', url: '#' },
            { label: 'YouTube Ads Management', url: '#' },
            { label: 'Programmatic Advertising', url: '#' },
            { label: 'Lead Generation Services', url: '#' },
            { label: 'Franchise PPC', url: '#' },
            { label: 'Enterprise PPC', url: '#' },
          ]
        },
        {
          title: 'Social Media Marketing',
          links: [
            { label: 'Social Media Management', url: '#' },
            { label: 'Social Media Brand Management', url: '#' },
            { label: 'Franchise Social Media', url: '#' },
            { label: 'Enterprise Social Media', url: '#' },
          ]
        },
        {
          title: 'Social Media Advertising',
          links: [
            { label: 'Facebook', url: '#' },
            { label: 'LinkedIn', url: '#' },
            { label: 'Twitter', url: '#' },
            { label: 'Instagram', url: '#' },
          ]
        },
        {
          title: 'Link Building',
          links: [
            { label: 'Digital PR Outreach', url: '#' },
            { label: 'HARO Link Building', url: '#' },
          ]
        },
        {
          title: 'Web Design & Development',
          links: [
            { label: 'Branding Services', url: '#' },
            { label: 'Custom Website Design', url: '#' },
            { label: 'WordPress Website Design', url: '#' },
            { label: 'Website Hosting', url: '#' },
            { label: 'ADA Compliance Services', url: '#' },
          ]
        },
        {
          title: 'Media Production',
          links: [
            { label: 'Video Production', url: '#' },
            { label: 'Video Testimonial Services', url: '#' },
            { label: 'Product Photography Services', url: '#' },
            { label: 'Drone Video and Photography Services', url: '#' },
          ]
        },
        {
          title: 'Content Marketing',
          links: [
            { label: 'SEO Content Writing', url: '#' },
            { label: 'Copywriting Services', url: '#' },
            { label: 'Translation Services', url: '#' },
            { label: 'Email Marketing Services', url: '#' },
          ]
        },
        {
          title: 'eCommerce Marketing',
          links: [
            { label: 'eCommerce SEO', url: '#' },
            { label: 'eCommerce PPC', url: '#' },
            { label: 'eCommerce Optimization', url: '#' },
            { label: 'Shopify SEO', url: '#' },
            { label: 'Shopify Web Design', url: '#' },
            { label: 'eCommerce Web Design', url: '#' },
          ]
        },
        {
          title: 'Amazon Marketplace Marketing',
          links: [
            { label: 'Amazon SEO', url: '#' },
            { label: 'Amazon Advertising/PPC', url: '#' },
            { label: 'Amazon Storefront & Branding', url: '#' },
            { label: 'Amazon Seller Consulting', url: '#' },
            { label: 'Amazon Posts Management', url: '#' },
            { label: 'Amazon DSP Advertising Management', url: '#' },
            { label: 'Walmart Marketplace', url: '#' },
            { label: 'Target Plus Marketplace', url: '#' },
          ]
        },
      ]
    },
    'LOCAL': {
      label: 'LOCAL',
      items: [
        {
          title: 'Reputation Management',
          links: [
            { label: 'Reputation Management Software', url: '#' },
            { label: 'Reputation Repair', url: '#' },
            { label: 'Social Media Reputation Management', url: '#' },
            { label: 'Franchise Reputation Management', url: '#' },
            { label: 'White Label Reputation Management', url: '#' },
          ]
        },
        {
          title: 'SMS Marketing',
          links: [
            { label: 'SMS Marketing', url: '#', isHeader: true },
          ]
        },
        {
          title: 'SmartLocal\'s Growth Acceleration Method',
          links: [
            { label: 'SmartLocal\'s Growth Acceleration Method', url: '#', isHeader: true },
          ]
        },
        {
          title: 'Review Generation',
          links: [
            { label: 'Review Monitoring', url: '#' },
            { label: 'Review Response', url: '#' },
            { label: 'Review Widget', url: '#' },
            { label: 'Review Checker', url: '#' },
          ]
        },
        {
          title: 'Listings Management',
          links: [
            { label: 'Listings Management', url: '#', isHeader: true },
          ]
        },
        {
          title: 'Survey Campaign Management',
          links: [
            { label: 'Survey Campaign Management', url: '#', isHeader: true },
          ]
        },
        {
          title: 'Insights Software',
          links: [
            { label: 'Insights Software', url: '#', isHeader: true },
          ]
        },
        {
          title: 'Web Chat',
          links: [
            { label: 'Web Chat', url: '#', isHeader: true },
          ]
        },
        {
          title: 'Referral Software',
          links: [
            { label: 'Referral Software', url: '#', isHeader: true },
          ]
        },
        {
          title: 'Local SEO',
          links: [
            { label: 'Local SEO', url: '#', isHeader: true },
          ]
        },
        {
          title: 'Social Media Management Software',
          links: [
            { label: 'Social Media Management Software', url: '#', isHeader: true },
          ]
        },
      ]
    },
    'RESULTS': {
      label: 'RESULTS',
      items: [
        {
          title: 'CASE STUDY',
          links: [
            { label: 'See how we increased organic traffic by 360%', url: '#' },
            { label: 'View client testimonials', url: '#' },
            { label: 'Design Portfolio', url: '#' },
            { label: 'Logo Design', url: '#' },
            { label: 'Video Production', url: '#' },
          ]
        }
      ]
    },
    'ABOUT': {
      label: 'ABOUT',
      items: [
        {
          title: 'About Us',
          links: [
            { label: 'Our Story', url: '#' },
            { label: 'Team', url: '#' },
            { label: 'Careers', url: '#' },
            { label: 'Awards & Recognition', url: '#' },
          ]
        }
      ]
    },
    'LEARN': {
      label: 'LEARN',
      items: [
        {
          title: 'Resources',
          links: [
            { label: 'Blog', url: '#' },
            { label: 'Guides', url: '#' },
            { label: 'Webinars', url: '#' },
            { label: 'Case Studies', url: '#' },
            { label: 'SEO Tools', url: '#' },
          ]
        }
      ]
    },
  };

  const handleMouseEnter = (dropdown: string) => {
    setActiveDropdown(dropdown);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  const menuItems = [
    { label: 'HOME', directLink: '/' },
    { label: 'SERVICES', dropdown: 'SERVICES' },
    { label: 'LOCAL', dropdown: 'LOCAL' },
    { label: 'RESULTS', dropdown: 'RESULTS' },
    { label: 'ABOUT', dropdown: 'ABOUT' },
    { label: 'LEARN', dropdown: 'LEARN' },
    { label: 'CONTACT', directLink: '/contact' }
  ];

  return (
    <div className="nav-dropdowns-container">
      {menuItems.map((item, index) => (
        <div 
          key={index} 
          className="dropdown-wrapper"
          onMouseEnter={() => item.dropdown ? handleMouseEnter(item.dropdown) : null}
          onMouseLeave={handleMouseLeave}
        >
          {item.directLink ? (
            <Link to={item.directLink} className="nav-item">
              {item.label}
            </Link>
          ) : (
            <div className={`nav-item ${activeDropdown === item.dropdown ? 'active' : ''}`}>
              {item.label} <i className="fas fa-chevron-down"></i>
            </div>
          )}
          
          {item.dropdown && activeDropdown === item.dropdown && dropdowns[item.dropdown] && (
            <div className="dropdown-content">
              <div className="dropdown-grid">
                {dropdowns[item.dropdown].items?.map((section, i) => (
                  <div key={i} className="dropdown-section">
                    {section.title && (
                      <h3 className="dropdown-title">{section.title}</h3>
                    )}
                    <ul className="dropdown-list">
                      {section.links.map((link, j) => (
                        <li key={j} className={link.isHeader ? "dropdown-header" : ""}>
                          <a href={link.url}>{link.label}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}