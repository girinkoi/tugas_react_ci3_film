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
        $config = [
            'upload_path' => FCPATH . 'upload/',
            'allowed_types' => 'gif|jpg|png|jpeg',
            'max_size'      => 2048,
            'encrypt_name'  => true
        ];

        $this->load->library('upload', $config);

        if(!$this->upload->do_upload('image')) {
            echo json_encode([
                'status' => false, 
                'error' => $this->upload->display_errors()
            ]);
            return;
        } 
        else 
        {
            $uploadData = $this->upload->data();
            $fileName = $uploadData['file_name'];

            $data = [
                'judul'     => $this->input->post('judul'),
                'rilis'     => $this->input->post('rilis'),
                'deskripsi' => $this->input->post('deskripsi'),
                'image'     => $fileName
            ];

            $status = $this->M_film->insert_data($data);
            echo json_encode(['status' => $status]);
        }   
    }

    public function update($id)
    {
        $config = [
            'upload_path'   => FCPATH . 'upload/',
            'allowed_types' => 'gif|jpg|png|jpeg',
            'max_size'      => 2048,
            'encrypt_name'  => true
        ];

        $this->load->library('upload', $config);

        if (!empty($_FILES['image']['name'])) 
        {

            if(!$this->upload->do_upload('image')) 
            {
                echo json_encode([
                    'status' => false, 
                    'error' => $this->upload->display_errors()
                ]);
                return;
            }

            $uploadData = $this->upload->data();
            $fileName = $uploadData['file_name'];

            $data = [
                'judul'     => $this->input->post('judul'),
                'rilis'     => $this->input->post('rilis'),
                'deskripsi' => $this->input->post('deskripsi'),
                'image'     => $fileName
            ];

        } 
        else 
        {
            $data = [
                'judul'     => $this->input->post('judul'),
                'rilis'     => $this->input->post('rilis'),
                'deskripsi' => $this->input->post('deskripsi')
            ];
        }

        $status = $this->M_film->update_film($id, $data);
        echo json_encode(['status' => $status]);
    }

}
