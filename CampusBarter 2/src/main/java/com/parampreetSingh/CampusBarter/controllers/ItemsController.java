package com.parampreetSingh.CampusBarter.controllers;

import com.parampreetSingh.CampusBarter.entity.Items;
import com.parampreetSingh.CampusBarter.service.ItemsService;
import org.bson.types.ObjectId;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController

public class ItemsController {
    @Autowired
    ItemsService itemsService;
    @GetMapping("/items")
    public List getAllItems(){
        return itemsService.getAll();
    }
    @PostMapping("/items")
    public boolean addItem(@RequestBody Items myEntry){
       itemsService.saveEntry(myEntry);
        return true;
    }
    @DeleteMapping("/items/{id}")
    public boolean delItem(@PathVariable ObjectId id){
        itemsService.delById(id);
        return true;
    }
    @GetMapping("/items/{id}")
    public Optional<Items> getById(@PathVariable ObjectId id){
       return itemsService.findById(id);
    }
    @PutMapping("/items/{id}")
    public boolean editItem(@PathVariable ObjectId id,@RequestBody Items newItem){
        Items oldItem = itemsService.findById(id).orElse(null);
        if(oldItem!=null){
            oldItem.setTitle(newItem.getTitle());
        }
        itemsService.saveEntry(oldItem);
    return true;
    }
}
