package com.parampreetSingh.CampusBarter.service;

import com.parampreetSingh.CampusBarter.entity.Items;
import com.parampreetSingh.CampusBarter.repositroy.ItemsRepository;
import org.bson.types.ObjectId;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;

@Component
public class ItemsService {
@Autowired
    ItemsRepository itemsRepository;
public void saveEntry(Items item){
    itemsRepository.save(item);
}
public List getAll(){
    return itemsRepository.findAll();
}
public void delById(ObjectId id){
    itemsRepository.deleteById(id);
}
public Optional<Items> findById(ObjectId id){
    return itemsRepository.findById(id);
}

}
