<?php

namespace App\Controllers;

use CodeIgniter\RESTful\ResourceController;
use App\Models\UserModel;
use App\Models\TeacherModel;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;

class AuthController extends ResourceController
{
    private $key;

    public function __construct()
    {
        $this->key = getenv('JWT_SECRET') ?: 'your_fallback_secret_key';

        // CORS Headers (Necessary for React-PHP communication)
        header("Access-Control-Allow-Origin: http://localhost:5173");
        header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
        header("Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE");

        if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
            header("HTTP/1.1 200 OK");
            exit();
        }
    }

    /**
     * Requirement #6: Single POST API for Registration
     */
    public function register()
    {
        $db = \Config\Database::connect();
        $userModel = new UserModel();
        $teacherModel = new TeacherModel();
        
        $data = $this->request->getJSON(true);

        if ($userModel->where('email', $data['email'])->first()) {
            return $this->response->setStatusCode(409)->setJSON(["error" => "Email already registered"]);
        }

        $db->transStart();

        $userId = $userModel->insert([
            'first_name' => $data['first_name'] ?? '',
            'last_name'  => $data['last_name'] ?? '',
            'email'      => $data['email'],
            'password'   => trim($data['password']), 
        ]);

        if ($userId) {
            $teacherModel->insert([
                'user_id'         => $userId,
                'university_name' => $data['university_name'] ?? '',
                'gender'          => $data['gender'] ?? '',
                'year_joined'     => $data['year_joined'] ?? '',
            ]);
        }

        $db->transComplete();

        if ($db->transStatus() === false) {
            return $this->response->setStatusCode(500)->setJSON([
                "error" => "Transaction failed",
                "db_error" => $db->error() 
            ]);
        }

        return $this->respondCreated(["message" => "Teacher registered successfully"]);
    }

    /**
     * Requirement #2: Login & JWT Generation
     */
    public function login()
    {
        try {
            $userModel = new UserModel();
            $data = $this->request->getJSON(true);
            $user = $userModel->where('email', $data['email'])->first();

            if (!$user || !password_verify(trim($data['password']), $user['password'])) {
                return $this->response->setStatusCode(401)->setJSON(["error" => "Invalid credentials"]);
            }

            $payload = [
                "iat" => time(),
                "exp" => time() + 3600,
                "uid" => $user['id'],
                "email" => $user['email']
            ];

            $token = JWT::encode($payload, $this->key, 'HS256');

            return $this->response->setJSON([
                "message" => "Login Successful",
                "token" => $token
            ]);

        } catch (\Exception $e) {
            return $this->response->setStatusCode(500)->setJSON(["error" => $e->getMessage()]);
        }
    }

    /**
     * NEW: Fetch Teachers with User Names (For TeachersPage.jsx)
     */
    public function getTeachers()
    {
        $db = \Config\Database::connect();
        $builder = $db->table('teachers');
        // Join the tables so we can see the Name and Email alongside the University
        $builder->select('teachers.*, auth_user.first_name, auth_user.last_name, auth_user.email');
        $builder->join('auth_user', 'auth_user.id = teachers.user_id');
        $query = $builder->get();

        return $this->response->setJSON($query->getResult());
    }

    /**
     * NEW: Fetch all Users (For UsersPage.jsx)
     */
    public function getUsers()
    {
        $userModel = new UserModel();
        return $this->response->setJSON($userModel->findAll());
    }
}