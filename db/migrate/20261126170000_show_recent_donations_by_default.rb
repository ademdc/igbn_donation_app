# The terminal now lists only amounts and times, behind a button, so it's safe to have on by default
class ShowRecentDonationsByDefault < ActiveRecord::Migration[7.1]
  def up
    change_column_default :accounts, :show_recent_donations, from: false, to: true
    execute "UPDATE accounts SET show_recent_donations = TRUE"
  end

  def down
    change_column_default :accounts, :show_recent_donations, from: true, to: false
  end
end
