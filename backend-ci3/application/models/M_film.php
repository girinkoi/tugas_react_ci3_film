<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class M_film extends CI_Model 
{

    public function get_all_film()
    {
        $query = $this->db->get('film');
        return $query->result_array();
    }

    public function get_all_film_by_id($id)
    {
        return $this->db->get_where('film', ['id' => $id])->row_array();
    }

    public function delete_film($id)
    {
        $this->db->where('id', $id);
        return $this->db->delete('film');
    }

    public function insert_data($data)
    {
         return $this->db->insert('film', $data);
    }

    public function update_film($id, $data)
    {
        $this->db->where('id', $id);
        $this->db->update('film', $data);
        return true;
    }
}   
?>  