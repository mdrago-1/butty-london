-- Sandwich cards use the Butty & Co. wordmark, same as the ones that already do.
-- Drink photos stay. Names, prices, descriptions, and hours are unchanged.

update menu_items
set photo = 'https://raw.githubusercontent.com/mdrago-1/butty-london/adf2a660759295dd04b09a7453b5c930a36f9ad1/public/butty-wordmark.svg'
where section <> 'Juices & Drinks'
  and coalesce(photo, '') is distinct from 'https://raw.githubusercontent.com/mdrago-1/butty-london/adf2a660759295dd04b09a7453b5c930a36f9ad1/public/butty-wordmark.svg';
