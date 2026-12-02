class AddAmountColumnsToAccounts < ActiveRecord::Migration[7.1]
  def change
    # nil fits as many buttons per row as the screen allows
    add_column :accounts, :amount_columns, :integer
  end
end
