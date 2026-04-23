import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import ProductTypes "types/product";
import OrderTypes "types/order";
import HomepageTypes "types/homepage";
import SettingsTypes "types/settings";
import HomepageLib "lib/homepage";
import SettingsLib "lib/settings";
import ProductMixin "mixins/product-api";
import OrderMixin "mixins/order-api";
import HomepageMixin "mixins/homepage-api";
import SettingsMixin "mixins/settings-api";
import BannerMixin "mixins/banner-api";
import AdminMixin "mixins/admin-api";
import Migration "migration";

(with migration = Migration.run)
actor {
  // Authorization state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Object storage infrastructure
  include MixinObjectStorage();

  // Product state
  let products = Map.empty<Nat, ProductTypes.Product>();
  let nextProductId = { var value : Nat = 1 };

  // Order state
  let orders = Map.empty<Nat, OrderTypes.Order>();
  let nextOrderId = { var value : Nat = 1 };

  // Homepage content state — initialized to defaults
  let homepageContent = { var value : HomepageTypes.HomepageContent = HomepageLib.defaultContent() };

  // Site settings state — initialized to defaults
  let siteSettings = { var value : SettingsTypes.SiteSettings = SettingsLib.defaultSettings() };

  // Banner state
  let banners = Map.empty<Nat, SettingsTypes.Banner>();
  let nextBannerId = { var value : Nat = 1 };

  // Domain mixins
  include ProductMixin(accessControlState, products, nextProductId);
  include OrderMixin(accessControlState, orders, nextOrderId);
  include HomepageMixin(accessControlState, homepageContent);
  include SettingsMixin(accessControlState, siteSettings);
  include BannerMixin(accessControlState, banners, nextBannerId);
  include AdminMixin(accessControlState);
};
