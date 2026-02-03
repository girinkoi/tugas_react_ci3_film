<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class Film extends CI_Controller {

    function __construct()
    {
        parent::__construct();
        $this->load->helper('url'); 
        $this->load->database();
        $this->load->library('session');
        $this->load->model('M_film');
        header("Access-Control-Allow-Origin: *");
        header("Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE");
        header("Access-Control-Allow-Headers: Content-Type, Authorization");
    }
    
	public function index()
	{
		header('Content-Type: application/json; charset=utf-8');
        echo json_encode($this->M_film->get_all_film());
	}

    public function detail($id)
    {
        $data = $this->M_film->get_all_film_by_id($id);
        echo json_encode($data);
    }

    public function delete($id)
    {
        $this->M_film->delete_film($id);
    }

    public function add() 
    {
        $input = json_decode(file_get_contents('php://input'), true);

        if ($input)
        {
            $data = [
                'judul'     => $input['judul'],
                'rilis'     => $input['rilis'],
                'deskripsi' => $input['deskripsi']
            ];

            $insert = $this->M_film->insert_data($data);

            if ($insert) 
            {
                echo json_encode(['status' => 'success']);
            }
        }
    }

    public function update($id)
    {
        $input = json_decode(file_get_contents('php://input'), true);

        if ($input) 
        {
            $data = [
                'judul'     => $input['judul'],
                'rilis'     => $input['rilis'],
                'deskripsi' => $input['deskripsi']
            ];

            $status = $this->M_film->update_film($id, $data);
            echo json_encode(['status' => $status]);
        }
    }
}
