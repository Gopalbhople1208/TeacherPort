<?php

use CodeIgniter\Router\RouteCollection;

/**
 * @var RouteCollection $routes
 */

// 1. Default Route
$routes->get('/', 'Home::index');

/**
 * 2. Preflight / CORS Support
 * This handles the "OPTIONS" request sent by the browser before the actual POST/GET.
 */
$routes->options('(:any)', 'AuthController::optionsHandler');

/**
 * 3. Public Auth Routes
 */
$routes->post('register', 'AuthController::register');
$routes->post('login', 'AuthController::login');

/**
 * 4. Protected Data Routes
 * These routes provide data for your TeachersPage.jsx and UsersPage.jsx.
 * Note: If you have the JWT filter ready, you can add ['filter' => 'jwt'] here.
 */
$routes->get('teachers', 'AuthController::getTeachers');
$routes->get('users', 'AuthController::getUsers');

/**
 * 5. CRUD Operations (Optional but recommended for a full system)
 */
$routes->group('api', function($routes) {
    $routes->post('teachers', 'AuthController::register'); // Re-using register for creation
    $routes->delete('teachers/(:num)', 'AuthController::deleteTeacher/$1');
    $routes->put('teachers/(:num)', 'AuthController::updateTeacher/$1');
});