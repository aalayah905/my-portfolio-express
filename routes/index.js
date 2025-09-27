var express = require('express');
var router = express.Router();

/**
 * File: index.js
 * Student: Aalayah Rodriguez
 * Student ID: 301080934
 * Date: September 26, 2025
 * Description: Routes for portfolio website.
 */

router.get('/', function(req, res, next) {
  res.render('home', { title: 'Home' });
});

router.get('/about', function(req, res, next) {
  res.render('about', { title: 'About Me' });
});

router.get('/projects', function(req, res, next) {
  res.render('projects', { title: 'My Projects' });
});

router.get('/services', function(req, res, next) {
  res.render('services', { title: 'Services' });
});

router.get('/contact', function(req, res, next) {
  res.render('contact', { title: 'Contact' });
});

module.exports = router;


