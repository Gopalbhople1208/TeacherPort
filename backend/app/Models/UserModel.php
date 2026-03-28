<?php

namespace App\Models;

use CodeIgniter\Model;

class UserModel extends Model
{
    // 1. Updated to match your 'auth_user' table from the SQL script
    protected $table            = 'auth_user';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = true;
    protected $returnType       = 'array';
    protected $protectFields    = true;

    // 2. Added first_name and last_name to allow them to be saved
    protected $allowedFields    = ['first_name', 'last_name', 'email', 'password'];

    // 3. Automatic hashing triggers
    protected $beforeInsert = ['hashPassword'];
    protected $beforeUpdate = ['hashPassword'];

    /**
     * Hashes the password before it is saved to the database.
     */
    protected function hashPassword(array $data)
    {
        if (isset($data['data']['password'])) {
            $data['data']['password'] = password_hash($data['data']['password'], PASSWORD_DEFAULT);
        }
        return $data;
    }
}