class AddAmountSizeToAccounts < ActiveRecord::Migration[7.1]
  def change
    add_column :accounts, :amount_size, :string, default: "normal", null: false
  end
end
