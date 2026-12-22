import json
from django.test import TestCase
from .models import Book, Member


class BorrowBookTests(TestCase):

    def test_cannot_borrow_unavailable_book(self):
        member = Member.objects.create(
            name="Ada Obi",
            email="ada@example.com"
        )

        book = Book.objects.create(
            title="Things Fall Apart",
            author="Chinua Achebe",
            available=False
        )

        response = self.client.post(
            "/api/borrow/",
            data=json.dumps({
                "member_id": member.id,
                "book_id": book.id
            }),
            content_type="application/json"
        )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(
            response.json()["message"],
            "This book is already on loan"
        )