import Common "common";

module {
  public type HomepageContent = {
    featuredProductIds : [Nat];
    heroTitle : Text;
    heroSubtitle : Text;
    whyChooseUs : [Common.WhyChooseUsItem];
    bannerIds : [Nat];
  };
};
