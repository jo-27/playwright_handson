Feature: Shopping Feature

Background:
  Given User opens shopping site

Scenario: Shopping Scenario
  When User adds product to cart
  Then Product should be added successfully