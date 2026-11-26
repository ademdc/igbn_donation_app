class MarketingController < ApplicationController
  LOCALES = Account::LOCALES

  layout "marketing"
  around_action :switch_locale, except: :locale_redirect

  def locale_redirect
    # The site opens in German whatever the browser language; visitors switch in the header
    redirect_to marketing_path(locale: "de")
  end

  def index
  end

  def imprint
  end

  def privacy
    render locale: [legal_text_locale]
  end

  def terms
    render locale: [legal_text_locale]
  end

  private

  # Legal texts exist in German (binding) and English; other locales get English
  def legal_text_locale
    I18n.locale == :de ? :de : :en
  end

  def switch_locale(&action)
    I18n.with_locale(params[:locale], &action)
  end
end
