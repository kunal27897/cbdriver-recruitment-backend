import type { Schema, Struct } from '@strapi/strapi';

export interface CommonSectionsAboutCbDriver extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_about_cb_drivers';
  info: {
    displayName: 'AboutCBDriver';
  };
  attributes: {
    BackgroundImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    CTAButton: Schema.Attribute.Component<'common-sections.button', false>;
    Description: Schema.Attribute.String;
    Features: Schema.Attribute.Component<'common-sections.features', true>;
    Heading: Schema.Attribute.String;
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    YoutubeUrl: Schema.Attribute.String;
  };
}

export interface CommonSectionsAboutUsHero extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_about_us_heroes';
  info: {
    displayName: 'AboutUsHero';
  };
  attributes: {
    CTAButton: Schema.Attribute.Component<'common-sections.button', false>;
    CTAButton1Text: Schema.Attribute.String;
    Description: Schema.Attribute.Blocks;
    Features: Schema.Attribute.Component<'common-sections.features', true>;
    Heading: Schema.Attribute.String;
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface CommonSectionsAdPurchaseDetails
  extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_ad_purchase_details';
  info: {
    displayName: 'AdPurchaseDetails';
  };
  attributes: {
    BoxContent: Schema.Attribute.Text;
    BoxImage: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    CTAButtonText: Schema.Attribute.String;
    Description: Schema.Attribute.String;
    Heading: Schema.Attribute.String;
    MainImage: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Note: Schema.Attribute.String;
    Points: Schema.Attribute.Component<'common-sections.points', true>;
  };
}

export interface CommonSectionsBenefits extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_benefits';
  info: {
    displayName: 'Benefits';
  };
  attributes: {
    Points: Schema.Attribute.Component<'common-sections.points', true>;
  };
}

export interface CommonSectionsBlocks extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_blocks';
  info: {
    displayName: 'Blocks';
  };
  attributes: {
    BlockTitle: Schema.Attribute.String;
    FAQs: Schema.Attribute.Component<'common-sections.faq', true>;
  };
}

export interface CommonSectionsButton extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_buttons';
  info: {
    displayName: 'Button';
  };
  attributes: {
    OpenInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    Text: Schema.Attribute.String;
    Url: Schema.Attribute.String;
  };
}

export interface CommonSectionsCardContent extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_card_contents';
  info: {
    displayName: 'CardContent';
  };
  attributes: {
    Icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Text: Schema.Attribute.Blocks;
    Title: Schema.Attribute.String;
  };
}

export interface CommonSectionsClientele extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_clienteles';
  info: {
    displayName: 'Clientele';
  };
  attributes: {
    Description: Schema.Attribute.String;
    Heading: Schema.Attribute.String;
    Logos: Schema.Attribute.Component<'common-sections.logos', true>;
  };
}

export interface CommonSectionsContactUsBlock extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_contact_us_blocks';
  info: {
    displayName: 'ContactUsBlock';
  };
  attributes: {
    ContactCardContent: Schema.Attribute.Component<
      'common-sections.card-content',
      true
    >;
    ContactCardSupportingText: Schema.Attribute.Blocks;
    ContactCardTitle: Schema.Attribute.String;
    Description: Schema.Attribute.Blocks;
    Heading: Schema.Attribute.String;
  };
}

export interface CommonSectionsCta extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_ctas';
  info: {
    displayName: 'CTA';
  };
  attributes: {
    BackgroundImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    CTAButton: Schema.Attribute.Component<'common-sections.button', false>;
    Description: Schema.Attribute.String;
    Heading: Schema.Attribute.String;
  };
}

export interface CommonSectionsCtaBlock extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_cta_blocks';
  info: {
    displayName: 'CTABlock';
  };
  attributes: {
    BackgroundImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    Details: Schema.Attribute.String;
    Heading: Schema.Attribute.String;
  };
}

export interface CommonSectionsCtaWithButton extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_cta_with_buttons';
  info: {
    displayName: 'CTAWithButton';
  };
  attributes: {
    BackgroundImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    CTAButtonText: Schema.Attribute.String;
    Heading: Schema.Attribute.String;
  };
}

export interface CommonSectionsDashboardFeatures
  extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_dashboard_features';
  info: {
    displayName: 'DashboardFeatures';
  };
  attributes: {
    Description: Schema.Attribute.String;
    Heading: Schema.Attribute.String;
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Points: Schema.Attribute.Component<'common-sections.feature-points', true>;
  };
}

export interface CommonSectionsDriverAdPricing extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_driver_ad_pricings';
  info: {
    displayName: 'DriverAdPricing';
  };
  attributes: {
    CTAButtonText: Schema.Attribute.String;
    Description: Schema.Attribute.Blocks;
    Heading: Schema.Attribute.String;
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Note: Schema.Attribute.String;
  };
}

export interface CommonSectionsDriverAdPromo extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_driver_ad_promos';
  info: {
    displayName: 'DriverAdPromo';
  };
  attributes: {
    CTAButton1Text: Schema.Attribute.String;
    CTAButton2Text: Schema.Attribute.String;
    Description: Schema.Attribute.String;
    DriverMeta: Schema.Attribute.Component<'common-sections.points', true>;
    DriverName: Schema.Attribute.String;
    DriverPhoto: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    Heading: Schema.Attribute.String;
    Summary: Schema.Attribute.String;
    SummaryTitle: Schema.Attribute.String;
    Tabs: Schema.Attribute.Component<'common-sections.tabs-block', true>;
  };
}

export interface CommonSectionsDriverAds extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_driver_ads';
  info: {
    displayName: 'DriverAds';
  };
  attributes: {
    CTAButtonText: Schema.Attribute.String;
    Heading: Schema.Attribute.String;
    Image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    Points: Schema.Attribute.Component<'common-sections.points', true>;
    TextBeforeCTAButton: Schema.Attribute.String;
  };
}

export interface CommonSectionsDriverSearchDetails
  extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_driver_search_details';
  info: {
    displayName: 'DriverSearchDetails';
  };
  attributes: {
    CTAButtonText: Schema.Attribute.String;
    Description: Schema.Attribute.String;
    Heading: Schema.Attribute.String;
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Points: Schema.Attribute.Component<'common-sections.feature-points', true>;
  };
}

export interface CommonSectionsDriverSearchInfo extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_driver_search_infos';
  info: {
    displayName: 'DriverSearchInfo';
  };
  attributes: {
    CTAButtonText: Schema.Attribute.String;
    Description: Schema.Attribute.Blocks;
    Heading: Schema.Attribute.String;
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Note: Schema.Attribute.String;
  };
}

export interface CommonSectionsExtraLinks extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_extra_links';
  info: {
    displayName: 'ExtraLinks';
  };
  attributes: {
    Icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    OpenInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    Text: Schema.Attribute.String;
    Url: Schema.Attribute.String;
  };
}

export interface CommonSectionsFaQs extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_fa_qs';
  info: {
    displayName: 'FAQs Block';
  };
  attributes: {
    CTAButton: Schema.Attribute.Component<'common-sections.button', false>;
    Description: Schema.Attribute.Blocks;
    FAQBlock: Schema.Attribute.Component<'common-sections.blocks', true>;
    Heading: Schema.Attribute.String;
  };
}

export interface CommonSectionsFaq extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_faqs';
  info: {
    displayName: 'FAQ';
  };
  attributes: {
    Answer: Schema.Attribute.Blocks;
    Question: Schema.Attribute.String;
  };
}

export interface CommonSectionsFeaturePoints extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_feature_points';
  info: {
    displayName: 'FeaturePoints';
  };
  attributes: {
    Description: Schema.Attribute.String;
    Icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Title: Schema.Attribute.String;
  };
}

export interface CommonSectionsFeatures extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_features';
  info: {
    displayName: 'Features';
  };
  attributes: {
    Icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Title: Schema.Attribute.String;
  };
}

export interface CommonSectionsFeaturesBanner extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_features_banners';
  info: {
    displayName: 'FeaturesBanner';
  };
  attributes: {
    CTAButtonText: Schema.Attribute.String;
    Description: Schema.Attribute.String;
    Heading: Schema.Attribute.String;
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Points: Schema.Attribute.Component<'common-sections.feature-points', true>;
  };
}

export interface CommonSectionsHeaderNavigation extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_header_navigations';
  info: {
    displayName: 'NavigationItems';
  };
  attributes: {
    OpenInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    Text: Schema.Attribute.String;
    Url: Schema.Attribute.String;
  };
}

export interface CommonSectionsHeroBanner extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_hero_banners';
  info: {
    displayName: 'HeroBanner';
  };
  attributes: {
    AutoplayVideo: Schema.Attribute.Media<
      'files' | 'videos' | 'images' | 'audios'
    >;
    Heading: Schema.Attribute.String;
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Subtitle: Schema.Attribute.String;
    Tab1: Schema.Attribute.Component<'common-sections.tab', false>;
    Tab2: Schema.Attribute.Component<'common-sections.tab', false>;
  };
}

export interface CommonSectionsHeroStatement extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_hero_statements';
  info: {
    displayName: 'HeroStatement';
  };
  attributes: {
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Text: Schema.Attribute.String;
  };
}

export interface CommonSectionsHireYourWay extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_hire_your_ways';
  info: {
    displayName: 'HireYourWay';
  };
  attributes: {
    BackgroundImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    CTAButtonText: Schema.Attribute.String;
    Description: Schema.Attribute.String;
    Heading: Schema.Attribute.String;
  };
}

export interface CommonSectionsItems extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_items';
  info: {
    displayName: 'Items';
  };
  attributes: {
    Label: Schema.Attribute.String;
    Value: Schema.Attribute.String;
  };
}

export interface CommonSectionsLogos extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_logos';
  info: {
    displayName: 'Logos';
  };
  attributes: {
    Image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
  };
}

export interface CommonSectionsOtherBenefits extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_other_benefits';
  info: {
    displayName: 'OtherBenefits';
  };
  attributes: {
    Heading: Schema.Attribute.String;
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Points: Schema.Attribute.Component<'common-sections.feature-points', true>;
  };
}

export interface CommonSectionsPlatformHighlightBlock
  extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_platform_highlight_blocks';
  info: {
    displayName: 'PlatformHighlightBlock';
  };
  attributes: {
    BackgroundImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    Features: Schema.Attribute.Component<'common-sections.features', true>;
    Heading: Schema.Attribute.String;
  };
}

export interface CommonSectionsPoints extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_points';
  info: {
    displayName: 'Points';
  };
  attributes: {
    Text: Schema.Attribute.String;
  };
}

export interface CommonSectionsPricingHero extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_pricing_heroes';
  info: {
    displayName: 'PricingHero';
  };
  attributes: {
    CTAButtonText: Schema.Attribute.String;
    Description: Schema.Attribute.String;
    Heading: Schema.Attribute.String;
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Points: Schema.Attribute.Component<'common-sections.points', true>;
  };
}

export interface CommonSectionsPurchaseDriverProfile
  extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_purchase_driver_profiles';
  info: {
    displayName: 'PurchaseDriverProfile';
  };
  attributes: {
    Heading: Schema.Attribute.String;
  };
}

export interface CommonSectionsRecruiterFeature extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_recruiter_features';
  info: {
    displayName: 'RecruiterFeature';
  };
  attributes: {
    Heading: Schema.Attribute.String;
    Icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Points: Schema.Attribute.Component<'common-sections.points', true>;
  };
}

export interface CommonSectionsSeo extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_seos';
  info: {
    displayName: 'SEO';
  };
  attributes: {
    canonicalURL: Schema.Attribute.String;
    keywords: Schema.Attribute.Text;
    metaDescription: Schema.Attribute.Blocks;
    metaImage: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    metaTitle: Schema.Attribute.String;
    SearchEngineCrawl: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
  };
}

export interface CommonSectionsSimplifiedHiring extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_simplified_hirings';
  info: {
    displayName: 'SimplifiedHiring';
  };
  attributes: {
    BackgroundImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    CTAButton: Schema.Attribute.Component<'common-sections.button', false>;
    Description: Schema.Attribute.Blocks;
    Features: Schema.Attribute.Component<'common-sections.features', true>;
    Heading: Schema.Attribute.String;
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Points: Schema.Attribute.Component<'common-sections.points', true>;
    YoutubeUrl: Schema.Attribute.String;
  };
}

export interface CommonSectionsSmartHiringBenefits
  extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_smart_hiring_benefits';
  info: {
    displayName: 'SmartHiringBenefits';
  };
  attributes: {
    Benefits: Schema.Attribute.Component<'common-sections.benefits', true>;
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface CommonSectionsSmartHiringSolution
  extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_smart_hiring_solutions';
  info: {
    displayName: 'SmartHiringSolution';
  };
  attributes: {
    CTAButton: Schema.Attribute.Component<'common-sections.button', true>;
    CTASubtitle: Schema.Attribute.String;
    CTATitle: Schema.Attribute.String;
    Description: Schema.Attribute.String;
    Features: Schema.Attribute.Component<'common-sections.features', true>;
    Heading: Schema.Attribute.String;
  };
}

export interface CommonSectionsStatisticPoints extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_statistic_points';
  info: {
    displayName: 'StatisticPoints';
  };
  attributes: {
    Number: Schema.Attribute.String;
    Text: Schema.Attribute.String;
  };
}

export interface CommonSectionsStatistics extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_statistics';
  info: {
    displayName: 'Statistics';
  };
  attributes: {
    Points: Schema.Attribute.Component<
      'common-sections.statistic-points',
      true
    >;
  };
}

export interface CommonSectionsTab extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_tabs';
  info: {
    displayName: 'Tab';
  };
  attributes: {
    CTAButtonText: Schema.Attribute.String;
    Description: Schema.Attribute.String;
    TabHeading: Schema.Attribute.String;
  };
}

export interface CommonSectionsTabsBlock extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_tabs_blocks';
  info: {
    displayName: 'TabsBlock';
  };
  attributes: {
    Items: Schema.Attribute.Component<'common-sections.items', true>;
    Layout: Schema.Attribute.Enumeration<['Half Width', 'Full Width']> &
      Schema.Attribute.DefaultTo<'Full Width'>;
    TabHeading: Schema.Attribute.String;
  };
}

export interface CommonSectionsTestimonial extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_testimonials';
  info: {
    displayName: 'Testimonial';
  };
  attributes: {
    Author: Schema.Attribute.String;
    Description: Schema.Attribute.String;
    Position: Schema.Attribute.String;
  };
}

export interface CommonSectionsTestimonialsBanner
  extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_testimonials_banners';
  info: {
    displayName: 'TestimonialsBanner';
  };
  attributes: {
    CTAButtonText: Schema.Attribute.String;
    Description: Schema.Attribute.String;
    Heading: Schema.Attribute.String;
    Testimonial: Schema.Attribute.Component<
      'common-sections.testimonial',
      false
    >;
  };
}

export interface CommonSectionsTestimonialsBlock
  extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_testimonials_blocks';
  info: {
    displayName: 'TestimonialsBlock';
  };
  attributes: {
    BackgroundImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    CTAButton: Schema.Attribute.Component<'common-sections.button', false>;
    Heading: Schema.Attribute.String;
    SupportingImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    Testimonials: Schema.Attribute.Component<
      'common-sections.testimonials-with-image',
      true
    >;
  };
}

export interface CommonSectionsTestimonialsList extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_testimonials_lists';
  info: {
    displayName: 'TestimonialsList';
  };
  attributes: {
    Description: Schema.Attribute.String;
    Heading: Schema.Attribute.String;
    SupportingImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    SupportingText: Schema.Attribute.String;
    Testimonials: Schema.Attribute.Component<
      'common-sections.testimonial',
      true
    >;
  };
}

export interface CommonSectionsTestimonialsWithImage
  extends Struct.ComponentSchema {
  collectionName: 'components_common_sections_testimonials_with_images';
  info: {
    displayName: 'TestimonialsWithImage';
  };
  attributes: {
    Logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Text: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'common-sections.about-cb-driver': CommonSectionsAboutCbDriver;
      'common-sections.about-us-hero': CommonSectionsAboutUsHero;
      'common-sections.ad-purchase-details': CommonSectionsAdPurchaseDetails;
      'common-sections.benefits': CommonSectionsBenefits;
      'common-sections.blocks': CommonSectionsBlocks;
      'common-sections.button': CommonSectionsButton;
      'common-sections.card-content': CommonSectionsCardContent;
      'common-sections.clientele': CommonSectionsClientele;
      'common-sections.contact-us-block': CommonSectionsContactUsBlock;
      'common-sections.cta': CommonSectionsCta;
      'common-sections.cta-block': CommonSectionsCtaBlock;
      'common-sections.cta-with-button': CommonSectionsCtaWithButton;
      'common-sections.dashboard-features': CommonSectionsDashboardFeatures;
      'common-sections.driver-ad-pricing': CommonSectionsDriverAdPricing;
      'common-sections.driver-ad-promo': CommonSectionsDriverAdPromo;
      'common-sections.driver-ads': CommonSectionsDriverAds;
      'common-sections.driver-search-details': CommonSectionsDriverSearchDetails;
      'common-sections.driver-search-info': CommonSectionsDriverSearchInfo;
      'common-sections.extra-links': CommonSectionsExtraLinks;
      'common-sections.fa-qs': CommonSectionsFaQs;
      'common-sections.faq': CommonSectionsFaq;
      'common-sections.feature-points': CommonSectionsFeaturePoints;
      'common-sections.features': CommonSectionsFeatures;
      'common-sections.features-banner': CommonSectionsFeaturesBanner;
      'common-sections.header-navigation': CommonSectionsHeaderNavigation;
      'common-sections.hero-banner': CommonSectionsHeroBanner;
      'common-sections.hero-statement': CommonSectionsHeroStatement;
      'common-sections.hire-your-way': CommonSectionsHireYourWay;
      'common-sections.items': CommonSectionsItems;
      'common-sections.logos': CommonSectionsLogos;
      'common-sections.other-benefits': CommonSectionsOtherBenefits;
      'common-sections.platform-highlight-block': CommonSectionsPlatformHighlightBlock;
      'common-sections.points': CommonSectionsPoints;
      'common-sections.pricing-hero': CommonSectionsPricingHero;
      'common-sections.purchase-driver-profile': CommonSectionsPurchaseDriverProfile;
      'common-sections.recruiter-feature': CommonSectionsRecruiterFeature;
      'common-sections.seo': CommonSectionsSeo;
      'common-sections.simplified-hiring': CommonSectionsSimplifiedHiring;
      'common-sections.smart-hiring-benefits': CommonSectionsSmartHiringBenefits;
      'common-sections.smart-hiring-solution': CommonSectionsSmartHiringSolution;
      'common-sections.statistic-points': CommonSectionsStatisticPoints;
      'common-sections.statistics': CommonSectionsStatistics;
      'common-sections.tab': CommonSectionsTab;
      'common-sections.tabs-block': CommonSectionsTabsBlock;
      'common-sections.testimonial': CommonSectionsTestimonial;
      'common-sections.testimonials-banner': CommonSectionsTestimonialsBanner;
      'common-sections.testimonials-block': CommonSectionsTestimonialsBlock;
      'common-sections.testimonials-list': CommonSectionsTestimonialsList;
      'common-sections.testimonials-with-image': CommonSectionsTestimonialsWithImage;
    }
  }
}
