import Types "../types/homepage";

module {
  public func defaultContent() : Types.HomepageContent {
    {
      heroTitle = "Turning Memories Into Art";
      heroSubtitle = "Handcrafted resin pieces made with love";
      featuredProductIds = [1, 2, 3];
      bannerIds = [];
      whyChooseUs = [
        {
          title = "Handmade with Love";
          description = "Each piece is crafted by hand";
        },
        {
          title = "Fully Customizable";
          description = "Personalize with your name and photos";
        },
        {
          title = "Premium Quality";
          description = "Only the finest resins and pigments";
        },
      ];
    };
  };
};
