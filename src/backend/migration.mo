import HomepageTypes "types/homepage";

module {
  // Old WhyChooseUsItem (unchanged shape)
  type OldWhyChooseUsItem = {
    title : Text;
    description : Text;
  };

  // Old HomepageContent — did NOT have bannerIds
  type OldHomepageContent = {
    featuredProductIds : [Nat];
    heroTitle : Text;
    heroSubtitle : Text;
    whyChooseUs : [OldWhyChooseUsItem];
  };

  type OldActor = {
    homepageContent : { var value : OldHomepageContent };
  };

  type NewActor = {
    homepageContent : { var value : HomepageTypes.HomepageContent };
  };

  public func run(old : OldActor) : NewActor {
    let oldContent = old.homepageContent.value;
    let newContent : HomepageTypes.HomepageContent = {
      featuredProductIds = oldContent.featuredProductIds;
      heroTitle = oldContent.heroTitle;
      heroSubtitle = oldContent.heroSubtitle;
      whyChooseUs = oldContent.whyChooseUs;
      bannerIds = [];
    };
    {
      homepageContent = { var value = newContent };
    };
  };
};
