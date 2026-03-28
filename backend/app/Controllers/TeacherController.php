<?php

namespace App\Controllers;

use App\Models\TeacherModel;

class TeacherController extends BaseController
{
    public function index()
    {
        $model = new TeacherModel();
        return $this->response->setJSON($model->findAll());
    }

    public function create()
    {
        $model = new TeacherModel();
        $data = $this->request->getJSON(true);

        $model->save($data);

        return $this->response->setJSON(["message" => "Teacher Added"]);
    }
}