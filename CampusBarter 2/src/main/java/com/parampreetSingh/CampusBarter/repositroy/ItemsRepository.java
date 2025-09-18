package com.parampreetSingh.CampusBarter.repositroy;

import com.parampreetSingh.CampusBarter.entity.Items;
import org.bson.types.ObjectId;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.repository.MongoRepository;


public interface ItemsRepository extends MongoRepository<Items, ObjectId> {

}
